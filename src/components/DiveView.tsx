import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { buildIndex, judge, normalize } from '../lib/answers'
import type { Dive } from '../lib/dive'
import { prettyDate } from '../lib/dive'
import { playSound } from '../lib/sfx'
import type { BuddyId, DiveRecord, RoundResult } from '../lib/storage'
import { LANDMARKS, MAX_DAY_SCORE, METRES_PER_POINT, TIERS, TIER_ORDER, ZONES, bandFor } from '../lib/tiers'
import type { TierId } from '../lib/tiers'
import Buddy from './Buddy'
import DepthRail from './DepthRail'
import Scene from './Scene'

const PREVIEW_MS = 3000
const ANSWER_MS = 25_000
const DIAL_R = 20
const DIAL_C = 2 * Math.PI * DIAL_R

/** the original's world is 2 px per metre and about 7,400 m tall */
const PX_PER_METRE = 2
const WORLD_HEIGHT = 14_800

const TIER_IDS = TIER_ORDER

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

/* ---------------------------------------------------------------- tier fx
   The original draws these on a canvas; FATHOM uses small DOM particles so
   the effects stay sharp at any pixel ratio. Timings and shapes follow the
   original's client: 8/11 crossing fish over 1.3-2s, a 220ms red flash, a
   chip-centred radial dim for Deep Cut, and 14/20 orbiting gold sprites. */

const FISH_SVG =
  '<svg viewBox="0 0 44 26" aria-hidden="true"><path d="M42 13C36 5 26 3 17 8L8 2l2 11-2 11 9-6c9 5 19 3 25-5Z" fill="currentColor"/><circle cx="35" cy="11" r="1.7" fill="#04101a"/></svg>'

type Later = (fn: () => void, ms: number) => void
type Alive = () => boolean

const rand = (min: number, max: number) => min + Math.random() * (max - min)

interface GemParticle {
  el: HTMLSpanElement
  ang: number
  rad: number
  w: number
  ph: number
}

function makeFish(className: string): HTMLSpanElement {
  const el = document.createElement('span')
  el.className = className
  el.setAttribute('aria-hidden', 'true')
  el.innerHTML = FISH_SVG
  return el
}

/** Too Clever: a school crosses the screen, alternating direction. */
function spawnSwarm(layer: HTMLElement, width: number, height: number, later: Later, alive: Alive) {
  const count = width < 700 ? 8 : 11
  for (let i = 0; i < count; i++) {
    if (!alive()) return
    const el = makeFish('dive-swarm-fish')
    layer.appendChild(el)

    const right = i % 2 === 0
    const from = right ? -70 : width + 70
    const to = right ? width + 70 : -70
    const flip = right ? 1 : -1
    const y = height * 0.42 + rand(-130, 130)
    const midY = height * 0.42 + rand(-30, 30)
    const endY = y + rand(-60, 60)
    const delay = 110 * i
    const duration = rand(1300, 2000)

    el.animate(
      [
        { transform: `translate(${from}px, ${y}px) scaleX(${flip})` },
        {
          transform: `translate(${(from + to) / 2}px, ${midY}px) scaleX(${flip}) rotate(${rand(-14, 14)}deg)`,
          offset: 0.5,
        },
        { transform: `translate(${to}px, ${endY}px) scaleX(${flip})` },
      ],
      { duration, delay, easing: 'cubic-bezier(.45,.05,.55,.95)', fill: 'both' },
    )

    later(() => {
      if (alive()) el.remove()
    }, delay + duration + 100)
  }
}

/** the original's screen flash: .42 opacity, fading over `fadeMs`, n times */
function flashScreen(layer: HTMLElement, color: string, count: number, fadeMs: number, later: Later, alive: Alive) {
  const pulse = (left: number) => {
    if (!alive()) return
    layer.style.transition = 'none'
    layer.style.background = color
    layer.style.opacity = '.42'
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!alive()) return
        layer.style.transition = `opacity ${fadeMs}ms ease-out`
        layer.style.opacity = '0'
      })
    })
    if (left > 1) later(() => pulse(left - 1), 2.1 * fadeMs)
  }
  pulse(count)
}

/** short-lived sparks for Rare, Deep Cut, Schooler and the gem. */
function spawnSparks(layer: HTMLElement, x: number, y: number, count: number, color: string, later: Later, alive: Alive) {
  for (let i = 0; i < count; i++) {
    if (!alive()) return
    const el = document.createElement('i')
    el.className = 'dive-spark'
    el.style.setProperty('--sc', color)
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`
    layer.appendChild(el)

    const angle = rand(0, Math.PI * 2)
    const speed = rand(14, 92)
    const dx = Math.cos(angle) * speed
    const dy = Math.sin(angle) * speed * 0.6
    const life = rand(380, 720)

    el.animate(
      [
        { transform: `translate3d(${x}px, ${y}px, 0)`, opacity: 0.95 },
        { transform: `translate3d(${x + dx}px, ${y + dy}px, 0)`, opacity: 0 },
      ],
      { duration: life, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'both' },
    )

    later(() => {
      if (alive()) el.remove()
    }, life + 60)
  }
}

/** the gem's 14/20 gold sprites, orbiting the chip. */
function createGems(layer: HTMLElement, count: number): GemParticle[] {
  const gems: GemParticle[] = []
  for (let i = 0; i < count; i++) {
    const el = document.createElement('i')
    el.className = 'dive-gem'
    const size = Math.max(4, Math.round(rand(15, 28) * 0.3))
    el.style.width = `${size}px`
    el.style.height = `${size}px`
    layer.appendChild(el)
    gems.push({
      el,
      ang: rand(0, Math.PI * 2),
      rad: rand(30, 78),
      w: rand(0.7, 2.2) * (Math.random() < 0.5 ? -1 : 1),
      ph: rand(0, 9),
    })
  }
  return gems
}

function positionGems(gems: GemParticle[], cx: number, cy: number, seconds: number, dissolve: number) {
  const scale = dissolve > 0 ? 0.62 * (1 + 7 * dissolve) : 1
  const alpha = Math.max(0, 0.92 - 1.15 * dissolve)
  for (const gem of gems) {
    const angle = gem.ang + seconds * gem.w
    const radius = gem.rad * scale
    const x = cx + Math.cos(angle) * radius * 1.12
    const y = cy + Math.sin(angle) * radius * 0.62 + 4 * Math.sin(2.2 * seconds + gem.ph)
    gem.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`
    gem.el.style.opacity = alpha.toFixed(2)
  }
}

/** Schooler: six small fish gather around the landed answer. */
function spawnRing(layer: HTMLElement, cx: number, cy: number, later: Later, alive: Alive) {
  const offsets: [number, number][] = [
    [-64, -26],
    [-88, 10],
    [64, -18],
    [88, 18],
    [-40, 34],
    [44, 38],
  ]
  offsets.forEach(([dx, dy], i) => {
    if (!alive()) return
    const el = makeFish('dive-ring-fish')
    el.style.left = '0'
    el.style.top = '0'
    layer.appendChild(el)

    const flip = dx > 0 ? -1 : 1
    const base = `translate(${cx + dx}px, ${cy + dy}px) translate(-50%, -50%) scaleX(${flip})`
    const duration = 1800 + i * 90
    el.animate(
      [
        { transform: `${base} translateY(0px)`, opacity: 0.9 },
        { transform: `${base} translateY(6px)`, opacity: 0.9, offset: 0.45 },
        { transform: `${base} translateY(0px)`, opacity: 0 },
      ],
      { duration, easing: 'ease-in-out', fill: 'both' },
    )

    later(() => {
      if (alive()) el.remove()
    }, duration + 80)
  })
}

/** Deep Cut: a radial clear hole around the chip, like the original's dim. */
function setDim(el: HTMLElement, x: number, y: number, radius: number) {
  el.style.background = `radial-gradient(circle at ${x.toFixed(1)}px ${y.toFixed(1)}px, transparent ${radius}px, rgba(2,4,10,.72) ${radius + 90}px, rgba(2,4,10,.96) ${radius + 260}px)`
}

function stageCenter(el: HTMLElement, stage: HTMLElement | null): { x: number; y: number } {
  const rect = el.getBoundingClientRect()
  const base = stage?.getBoundingClientRect()
  return {
    x: rect.left - (base?.left ?? 0) + rect.width / 2,
    y: rect.top - (base?.top ?? 0) + rect.height / 2,
  }
}

/**
 * Durations and easings pulled from the original descent engine: a plankton
 * answer drifts down slowly, a gem plunges for nearly five seconds.
 */
const DESCENT: Record<TierId | 'miss', { dur: number; ease: (t: number) => number }> = {
  plankton: { dur: 3400, ease: easeInOutSine },
  tooclever: { dur: 3000, ease: easeInOutCubic },
  schooler: { dur: 3000, ease: easeInOutCubic },
  rare: { dur: 3400, ease: easeInOutCubic },
  deepcut: { dur: 4300, ease: easeInOutCubic },
  pearl: { dur: 4600, ease: easeInOutCubic },
  miss: { dur: 900, ease: easeOutCubic },
}

type Phase = 'preview' | 'answering' | 'feedback' | 'done'

interface Props {
  dive: Dive
  sound: boolean
  buddy: BuddyId
  onFinish: (record: DiveRecord) => void
  onHome: () => void
  onEndless: () => void
  onArchive: () => void
  onPacks: () => void
}

interface Descent {
  result: RoundResult
  start: number
  end: number
  lines: { tier: TierId; depth: number }[]
}

const AMBIENT = (() => {
  const items: { depth: number; label: string; side: 'left' | 'right'; major: boolean }[] = [
    { depth: 0, label: 'SURFACE · 0m', side: 'right', major: true },
    ...ZONES.filter((z) => z.from > 0).map((z) => ({
      depth: z.from,
      label: z.name,
      side: 'left' as const,
      major: true,
    })),
    ...LANDMARKS.map((l, i) => ({
      depth: l.depth,
      label: l.label,
      side: (i % 2 === 0 ? 'left' : 'right') as 'left' | 'right',
      major: false,
    })),
  ]
  return items.sort((a, b) => a.depth - b.depth)
})()

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
}

/** where the current depth line sits on screen, below the HUD */
function focusFor(): number {
  const h = typeof window === 'undefined' ? 900 : window.innerHeight
  return Math.round(Math.max(196, Math.min(270, h * 0.26)))
}

function shareText(dive: Dive, score: number, results: RoundResult[]): string {
  const grid = results.map((r) => (r.tier ? TIERS[r.tier].emoji : '⬛')).join('')
  const band = bandFor(score)
  const where =
    dive.mode === 'endless'
      ? `endless dive #${dive.diveNumber}`
      : dive.mode === 'archive'
        ? `practice · dive #${dive.dayNumber}`
        : dive.mode === 'pack'
          ? `${dive.packName} · pack dive`
          : `dive #${dive.dayNumber}`
  return [
    `FATHOM · ${where}`,
    grid,
    `${score}/${MAX_DAY_SCORE} · ${(score * METRES_PER_POINT).toLocaleString()}m`,
    band.verdict,
    'fathom · no ads, no paywalls, no account',
  ].join('\n')
}

export default function DiveView({ dive, sound, buddy, onFinish, onHome, onEndless, onArchive, onPacks }: Props) {
  const [phase, setPhase] = useState<Phase>('preview')
  const [round, setRound] = useState(0)
  const [results, setResults] = useState<RoundResult[]>([])
  const [input, setInput] = useState('')
  const [rejected, setRejected] = useState<string | null>(null)
  /** a corrected answer waiting in the box for the player to send */
  const [fixed, setFixed] = useState<{ raw: string; display: string; kind: 'spelling' | 'meaning' } | null>(null)
  const [deadline, setDeadline] = useState<number | null>(null)
  const [now, setNow] = useState(() => Date.now())
  const [copied, setCopied] = useState(false)
  const [descent, setDescent] = useState<Descent | null>(null)
  const [lines, setLines] = useState<{ tier: TierId; depth: number }[]>([])
  const [landed, setLanded] = useState<RoundResult | null>(null)
  const [roundAnchor, setRoundAnchor] = useState(0)
  const [focusY, setFocusY] = useState(focusFor)

  const saved = useRef(false)
  const pausedAt = useRef<number | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const worldRef = useRef<HTMLDivElement | null>(null)
  const chipRef = useRef<HTMLDivElement | null>(null)
  const depthRef = useRef<HTMLSpanElement | null>(null)
  const scoreRef = useRef<HTMLSpanElement | null>(null)
  const lineRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const camera = useRef(0)
  const lock = useRef(false)
  const scoreAnimating = useRef(false)
  const flashRef = useRef<HTMLDivElement | null>(null)
  const swarmRef = useRef<HTMLDivElement | null>(null)
  const fxLayerRef = useRef<HTMLDivElement | null>(null)
  const dimRef = useRef<HTMLDivElement | null>(null)
  const fxTimers = useRef<number[]>([])
  const fxGen = useRef(0)
  const fxHoldRaf = useRef<number | null>(null)
  const gemParticles = useRef<GemParticle[]>([])
  const lastFxPoint = useRef<{ x: number; y: number } | null>(null)

  const indexes = useMemo(() => dive.prompts.map((p) => buildIndex(p)), [dive])
  const prompt = dive.prompts[round]
  const index = indexes[round]
  const total = dive.prompts.length
  const score = results.reduce((sum, r) => sum + r.score, 0)
  const metres = score * METRES_PER_POINT
  const band = bandFor(score)
  const landedDepth = landed ? roundAnchor + (landed.tier ? landed.score * METRES_PER_POINT : 40) : 0

  function drawWorld(depth: number, y = focusY) {
    if (worldRef.current) {
      worldRef.current.style.transform = `translate3d(0, ${y - PX_PER_METRE * depth}px, 0)`
    }
    const scene = stageRef.current?.querySelector<HTMLElement>('.scene')
    scene?.style.setProperty('--depth', String(Math.max(0, Math.min(1, depth / (MAX_DAY_SCORE * METRES_PER_POINT)))))
  }

  /* the world is positioned by hand: React never re-renders it per frame */
  useLayoutEffect(() => {
    drawWorld(camera.current, focusY)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusY])

  useEffect(() => {
    const onResize = () => setFocusY(focusFor())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    return () => {
      fxTimers.current.forEach((id) => window.clearTimeout(id))
      if (fxHoldRaf.current !== null) cancelAnimationFrame(fxHoldRaf.current)
    }
  }, [])

  useLayoutEffect(() => {
    if (depthRef.current) depthRef.current.textContent = Math.round(metres).toLocaleString()
  }, [metres])

  useLayoutEffect(() => {
    if (scoreRef.current && !scoreAnimating.current) scoreRef.current.textContent = String(score)
  }, [score])

  useEffect(() => {
    if (!deadline) return
    const id = window.setInterval(() => setNow(Date.now()), 90)
    return () => window.clearInterval(id)
  }, [deadline])

  useEffect(() => {
    if (!deadline || now < deadline) return
    if (phase === 'preview') {
      setPhase('answering')
      setDeadline(Date.now() + ANSWER_MS)
      setNow(Date.now())
    } else if (phase === 'answering') {
      startDescent({
        promptId: prompt.id,
        promptText: prompt.text,
        raw: '',
        answer: '—',
        tier: null,
        score: 0,
        msLeft: 0,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now, deadline, phase])

  useEffect(() => {
    if (phase === 'answering') inputRef.current?.focus()
  }, [phase, round])

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        pausedAt.current = Date.now()
      } else if (pausedAt.current) {
        const delta = Date.now() - pausedAt.current
        pausedAt.current = null
        setDeadline((d) => (d ? d + delta : d))
        setNow(Date.now())
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  useEffect(() => {
    // first look at the prompt starts on mount, like the original
    setNow(Date.now())
    setDeadline(Date.now() + PREVIEW_MS)
  }, [])

  function countScore(to: number, gold: boolean) {
    const el = scoreRef.current
    const from = Number(el?.textContent ?? 0)
    scoreAnimating.current = true
    if (!el) {
      scoreAnimating.current = false
      return
    }
    const duration = prefersReducedMotion() ? 1 : gold ? 1100 : 700
    const started = performance.now()
    const step = (t: number) => {
      const p = Math.min(1, (t - started) / duration)
      const eased = 1 - Math.pow(1 - p, 4)
      const shown = gold && p < 0.9 ? 1.06 * eased : eased
      el.textContent = String(Math.round(from + (to - from) * shown))
      if (p < 1) {
        requestAnimationFrame(step)
      } else {
        el.textContent = String(to)
        scoreAnimating.current = false
        if (gold) {
          el.classList.add('slam')
          window.setTimeout(() => el.classList.remove('slam'), 520)
        }
      }
    }
    requestAnimationFrame(step)
  }

  /** a miss sinks 40 m as a nudge, but never moves the score depth; ease back on the next prompt */
  function settleCamera(target: number) {
    const from = camera.current
    if (Math.abs(from - target) < 0.5) {
      camera.current = target
      drawWorld(target)
      if (depthRef.current) depthRef.current.textContent = Math.round(target).toLocaleString()
      return
    }
    const duration = prefersReducedMotion() ? 1 : 650
    const began = performance.now()
    const step = (t: number) => {
      const p = Math.min(1, (t - began) / duration)
      const depth = from + (target - from) * (1 - Math.pow(1 - p, 3))
      camera.current = depth
      drawWorld(depth)
      if (depthRef.current) depthRef.current.textContent = Math.round(depth).toLocaleString()
      if (p < 1) {
        requestAnimationFrame(step)
      } else {
        camera.current = target
        drawWorld(target)
        if (depthRef.current) depthRef.current.textContent = Math.round(target).toLocaleString()
      }
    }
    requestAnimationFrame(step)
  }

  function later(fn: () => void, ms: number) {
    const id = window.setTimeout(fn, ms)
    fxTimers.current.push(id)
    return id
  }

  /** remove every transient effect before the next round or a new dive */
  function clearFx() {
    fxGen.current += 1
    fxTimers.current.forEach((id) => window.clearTimeout(id))
    fxTimers.current = []
    if (fxHoldRaf.current !== null) {
      cancelAnimationFrame(fxHoldRaf.current)
      fxHoldRaf.current = null
    }
    gemParticles.current = []
    fxLayerRef.current?.replaceChildren()
    swarmRef.current?.replaceChildren()
    if (flashRef.current) {
      flashRef.current.style.transition = 'none'
      flashRef.current.style.opacity = '0'
    }
    dimRef.current?.classList.remove('on')
    lastFxPoint.current = null
  }

  function startDescent(result: RoundResult) {
    if (lock.current) return
    lock.current = true
    clearFx()
    const start = roundAnchor
    const end = start + (result.tier ? result.score * METRES_PER_POINT : 40)
    const lines = result.tier
      ? TIER_IDS.map((tier) => ({ tier, depth: start + TIERS[tier].score * METRES_PER_POINT }))
      : []
    setPhase('feedback')
    setDeadline(null)
    setRejected(null)
    setInput('')
    setLines(lines)
    setDescent({ result, start, end, lines })
  }

  /* one rAF camera move per guess, exactly the shape of the original's plunge */
  useEffect(() => {
    if (!descent) return
    const { result, start, end, lines } = descent
    const cfg = DESCENT[result.tier ?? 'miss']
    const reduced = prefersReducedMotion()
    const duration = reduced ? 600 : cfg.dur
    const began = performance.now()
    let raf = 0

    const stage = stageRef.current
    const width = stage?.clientWidth ?? window.innerWidth
    const height = stage?.clientHeight ?? window.innerHeight
    const gen = ++fxGen.current
    const alive = () => gen === fxGen.current
    const chipStart = chipRef.current ? stageCenter(chipRef.current, stage) : { x: width / 2, y: focusY - 180 }
    lastFxPoint.current = chipStart

    if (!reduced && result.tier) {
      const flashEl = flashRef.current
      const swarmEl = swarmRef.current
      const fxEl = fxLayerRef.current
      const dimEl = dimRef.current
      switch (result.tier) {
        case 'tooclever':
          if (flashEl) flashScreen(flashEl, 'rgba(255,159,67,.7)', 3, 130, later, alive)
          if (swarmEl) spawnSwarm(swarmEl, width, height, later, alive)
          break
        case 'rare':
          if (flashEl) flashScreen(flashEl, 'rgba(255,82,82,.4)', 1, 220, later, alive)
          if (fxEl) spawnSparks(fxEl, chipStart.x, chipStart.y, 10, TIERS.rare.color, later, alive)
          break
        case 'deepcut':
          if (dimEl) {
            setDim(dimEl, chipStart.x, chipStart.y, 66)
            dimEl.classList.add('on')
          }
          break
        case 'pearl':
          if (flashEl) flashScreen(flashEl, 'rgba(255,209,102,.45)', 1, 180, later, alive)
          if (fxEl) {
            gemParticles.current = createGems(fxEl, width < 700 ? 14 : 20)
            positionGems(gemParticles.current, chipStart.x, chipStart.y, 0, 0)
          }
          break
      }
    }

    const holdGems = (point: { x: number; y: number }) => {
      const started = performance.now()
      const step = (t: number) => {
        if (!alive()) return
        const p = Math.min(1, (t - started) / 1500)
        positionGems(gemParticles.current, point.x, point.y, (t - began) / 1000, p)
        if (p < 1) {
          fxHoldRaf.current = requestAnimationFrame(step)
        } else {
          gemParticles.current.forEach((gem) => gem.el.remove())
          gemParticles.current = []
          fxHoldRaf.current = null
        }
      }
      fxHoldRaf.current = requestAnimationFrame(step)
    }

    const finish = () => {
      camera.current = end
      drawWorld(end)
      setDescent(null)
      setLanded(result)
      setResults((prev) => [...prev, result])
      playSound(result.tier ? 'hit' : 'miss', !sound)
      countScore(score + result.score, result.tier === 'pearl')

      const point = lastFxPoint.current ?? { x: width / 2, y: focusY - 40 }
      if (!reduced && result.tier) {
        const flashEl = flashRef.current
        const fxEl = fxLayerRef.current
        const dimEl = dimRef.current
        switch (result.tier) {
          case 'tooclever':
            if (flashEl) flashScreen(flashEl, 'rgba(255,159,67,.6)', 2, 130, later, alive)
            if (fxEl) spawnSparks(fxEl, point.x, point.y, 18, TIERS.tooclever.color, later, alive)
            break
          case 'rare':
            if (flashEl) flashScreen(flashEl, 'rgba(255,82,82,.45)', 1, 240, later, alive)
            if (fxEl) spawnSparks(fxEl, point.x, point.y, 22, TIERS.rare.color, later, alive)
            break
          case 'deepcut':
            if (dimEl) setDim(dimEl, point.x, point.y, 200)
            if (fxEl) spawnSparks(fxEl, point.x, point.y, 18, TIERS.deepcut.color, later, alive)
            later(() => {
              if (alive() && dimEl) dimEl.classList.remove('on')
            }, 2300)
            break
          case 'schooler':
            if (fxEl) {
              spawnRing(fxEl, point.x, point.y, later, alive)
              spawnSparks(fxEl, point.x, point.y, 16, TIERS.schooler.color, later, alive)
            }
            break
          case 'pearl':
            if (flashEl) flashScreen(flashEl, 'rgba(255,209,102,.35)', 1, 220, later, alive)
            if (fxEl) spawnSparks(fxEl, point.x, point.y, 18, TIERS.pearl.color, later, alive)
            holdGems(point)
            break
        }
      }
    }

    const frame = (t: number) => {
      const p = Math.min(1, (t - began) / duration)
      const eased = cfg.ease(p)
      const cam = start + (end - start) * eased
      const chipDepth = start + 90 + (end - start - 90) * eased
      drawWorld(cam)

      if (chipRef.current && result.tier) {
        let x = 0
        let rot = 0
        if (result.tier === 'plankton') {
          x = 36 * Math.sin(7 * eased) * (1 - 0.25 * eased)
          rot = 0.55 * x
        } else if (result.tier === 'tooclever') {
          x = 7 * Math.sin(42 * eased) + Math.sin(97 * eased) * 1.5
          rot = Math.sin(53 * eased) * 3
        } else if (result.tier === 'pearl') {
          x = Math.sin(24 * eased) * (1 - eased) * 26
          rot = 0.5 * x
        } else {
          x = Math.sin(16 * eased) * (1 - eased) * 14
          rot = 0.4 * x
        }
        chipRef.current.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), ${
          PX_PER_METRE * chipDepth
        }px, 0) rotate(${rot.toFixed(2)}deg)`
      }

      if (!reduced && result.tier) {
        const chip = chipRef.current
        if (chip) {
          const point = stageCenter(chip, stage)
          lastFxPoint.current = point
          if (result.tier === 'pearl' && gemParticles.current.length) {
            positionGems(gemParticles.current, point.x, point.y, (t - began) / 1000, 0)
          } else if (result.tier === 'deepcut' && dimRef.current) {
            setDim(dimRef.current, point.x, point.y, 66)
          }
        }
      }

      if (depthRef.current) depthRef.current.textContent = Math.round(cam).toLocaleString()

      for (const line of lines) {
        const el = lineRefs.current[line.tier]
        if (el && chipDepth > line.depth - 4) el.classList.add('passed')
      }

      if (p < 1) raf = requestAnimationFrame(frame)
      else finish()
    }

    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [descent])

  function submit(raw: string) {
    if (phase !== 'answering' || lock.current) return
    const trimmed = raw.trim()
    if (!trimmed) return
    const verdict = judge(index, trimmed)

    if (verdict.kind === 'miss') {
      setFixed(null)
      setRejected(trimmed)
      playSound('miss', !sound)
      return
    }

    /*
     * Autocorrect belongs in the answer box, not in the score. The original
     * committed a correction silently; here the accepted word is written back
     * into the box, the player sees what the game heard, and a second DIVE
     * sends it. Nothing scores that the player never had a chance to read, and
     * a loose meaning match is easy to undo.
     */
    if (verdict.corrected && normalize(trimmed) !== normalize(verdict.display)) {
      setInput(verdict.display)
      setRejected(null)
      setFixed({ raw: trimmed, display: verdict.display, kind: verdict.correction ?? 'spelling' })
      requestAnimationFrame(() => {
        const el = inputRef.current
        if (!el) return
        el.focus()
        el.setSelectionRange(el.value.length, el.value.length)
      })
      return
    }

    // If the box was corrected, the result card still credits what was typed.
    const fixedFrom = fixed && normalize(trimmed) === normalize(fixed.display) ? fixed : null

    startDescent({
      promptId: prompt.id,
      promptText: prompt.text,
      raw: fixedFrom ? fixedFrom.raw : trimmed,
      answer: verdict.display,
      tier: verdict.tier,
      score: TIERS[verdict.tier].score,
      msLeft: deadline ? Math.max(0, deadline - Date.now()) : 0,
      corrected: Boolean(fixedFrom) || verdict.corrected,
      correction: fixedFrom ? fixedFrom.kind : verdict.correction,
    })
  }

  function advance() {
    clearFx()
    const next = round + 1
    if (next >= total) {
      settleCamera(metres)
      if (!saved.current) {
        saved.current = true
        onFinish({
          key: dive.id,
          mode: dive.mode,
          date: dive.date,
          dayNumber: dive.dayNumber,
          diveNumber: dive.diveNumber,
          score,
          results,
          finishedAt: Date.now(),
        })
      }
      setPhase('done')
      setLanded(null)
      playSound('win', !sound)
      return
    }

    /* the next prompt card hangs from the score depth, not the miss nudge */
    settleCamera(metres)
    setRoundAnchor(metres)
    setRound(next)
    setInput('')
    setRejected(null)
    setFixed(null)
    setDescent(null)
    setLines([])
    setLanded(null)
    setPhase('preview')
    setNow(Date.now())
    setDeadline(Date.now() + PREVIEW_MS)
    lock.current = false
  }

  async function share() {
    const text = shareText(dive, score, results)
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const remaining = deadline ? Math.max(0, deadline - now) : 0
  const seconds = Math.ceil(remaining / 1000)
  const windowMs = phase === 'preview' ? PREVIEW_MS : ANSWER_MS
  const frac = Math.max(0, Math.min(1, remaining / windowMs))
  const urgent = phase === 'answering' && seconds <= 5

  const where =
    dive.mode === 'endless'
      ? `ENDLESS #${dive.diveNumber}`
      : dive.mode === 'archive'
        ? `PRACTICE · #${dive.dayNumber}`
        : dive.mode === 'pack'
          ? dive.packName ?? 'PACK'
          : `DIVE #${dive.dayNumber}`

  return (
    <div className="stage dive" ref={stageRef}>
      <Scene mode="under" depth={metres / (MAX_DAY_SCORE * METRES_PER_POINT)} />

      <div className="dive-world" ref={worldRef} style={{ height: WORLD_HEIGHT }}>
        {AMBIENT.map((item) => {
          /* the result banner covers the water just above the landed depth */
          const behindBanner =
            landed !== null &&
            item.depth >= landedDepth - 90 &&
            item.depth <= landedDepth + 5
          return (
            <div
              key={`${item.depth}:${item.label}`}
              className={`dive-amb ${item.side} ${item.major ? 'major' : ''}`}
              style={{ top: PX_PER_METRE * item.depth - 9, display: behindBanner ? 'none' : undefined }}
            >
              {item.side === 'left' && <span className="dash">──</span>}
              <span>{item.label}</span>
              {item.side === 'right' && <span className="dash">──</span>}
            </div>
          )
        })}

        {lines.map((line, i) => (
          <div
            key={line.tier}
            ref={(el) => {
              lineRefs.current[line.tier] = el
            }}
            className="dive-tierline"
            style={
              {
                top: PX_PER_METRE * line.depth,
                '--tc': TIERS[line.tier].color,
                '--i': `${i * 90}ms`,
              } as CSSProperties
            }
          >
            <span className="tag">
              <i />
              {TIERS[line.tier].name} · {TIERS[line.tier].score}
            </span>
          </div>
        ))}

        <section
          className={`prompt-card dive-card ${phase === 'feedback' || phase === 'done' ? 'spent' : ''}`}
          key={prompt.id}
          style={{ top: PX_PER_METRE * roundAnchor }}
        >
          <p className="prompt-kicker">
            PROMPT {round + 1} OF {total}
          </p>
          <h1 className="prompt-text">{prompt.text}</h1>
          <p className="prompt-hint">▼ rarer answers sink deeper ▼</p>
        </section>

        {descent?.result.tier && (
          <div
            className={`dive-chip${descent.result.tier === 'pearl' ? ' gold' : ''}`}
            ref={chipRef}
            aria-hidden="true"
            style={
              {
                '--cc': TIERS[descent.result.tier].color,
                transform: `translate3d(-50%, ${PX_PER_METRE * (descent.start + 90)}px, 0)`,
              } as CSSProperties
            }
          >
            “{descent.result.answer.toUpperCase()}”
          </div>
        )}

        {landed && (
          <div
            className={`dive-landed ${landed.tier ? '' : 'miss'}`}
            role="status"
            aria-live="polite"
            style={
              {
                top: PX_PER_METRE * (roundAnchor + (landed.tier ? landed.score * METRES_PER_POINT : 40)),
                '--tc': landed.tier ? TIERS[landed.tier].color : 'var(--miss)',
              } as CSSProperties
            }
          >
            <p className="tname">{landed.tier ? TIERS[landed.tier].name.toUpperCase() : 'NOTHING LANDED'}</p>
            <p className="tans">“{landed.answer}”</p>
            <p className="tpts">
              <b>+{landed.score} PTS</b>
              {landed.score > 0 && ` · SANK ${(landed.score * METRES_PER_POINT).toLocaleString()}m`}
            </p>
            <p className="tsub">
              {landed.tier ? TIERS[landed.tier].blurb : 'the clock beat you to it. nothing lost but time.'}
            </p>
            {landed.corrected && (
              <p className="tauto">
                {landed.correction === 'meaning' ? 'MEANING MATCH' : 'AUTOCORRECTED'} FROM “{landed.raw.toUpperCase()}”
              </p>
            )}
          </div>
        )}
      </div>

      <div className="dive-dim" ref={dimRef} aria-hidden="true" />
      <div className="dive-swarm" ref={swarmRef} aria-hidden="true" />
      <div className="dive-fx" ref={fxLayerRef} aria-hidden="true" />
      <div className="dive-flash" ref={flashRef} aria-hidden="true" />
      <div className="dive-shade" aria-hidden="true" />
      <div className="dive-wash" aria-hidden="true" />

      <header className="hud">
        <div className="hud-box">
          <span className="hud-label">DEPTH</span>
          <span className="hud-value">
            <span ref={depthRef} />
            <i>m</i>
          </span>
        </div>

        <div className="hud-middle">
          <div className="pips" aria-label={`Prompt ${Math.min(round + 1, total)} of ${total}`}>
            {dive.prompts.map((p, i) => {
              const done = results[i]
              return (
                <span
                  key={p.id}
                  className={`pip ${done ? 'done' : ''} ${
                    i === round && (phase === 'preview' || phase === 'answering') ? 'active' : ''
                  } ${done && !done.tier ? 'missed' : ''}`}
                  style={done?.tier ? { background: TIERS[done.tier].color } : undefined}
                />
              )
            })}
          </div>
          <span className="hud-progress">
            PROMPT {Math.min(round + 1, total)} OF {total}
          </span>
        </div>

        <div className="hud-box right">
          <span className="hud-label">SCORE</span>
          <span className="hud-value">
            <span ref={scoreRef} />
          </span>
        </div>
      </header>

      <div className="stage-tools">
        <button className="icon-btn" onClick={onHome} aria-label="Leave the dive">
          ◀
        </button>
      </div>

      {(phase === 'preview' || phase === 'answering') && (
        <p className="dive-where">
          {where} · {prettyDate(dive.date)}
        </p>
      )}

      {(phase === 'preview' || phase === 'answering') && (
        <>
          <form
            className="dock"
            onSubmit={(e) => {
              e.preventDefault()
              submit(input)
            }}
          >
            <div className={`dial ${urgent ? 'urgent' : ''}`} aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <circle className="dial-track" cx="24" cy="24" r={DIAL_R} />
                <circle
                  className="dial-ring"
                  cx="24"
                  cy="24"
                  r={DIAL_R}
                  strokeDasharray={DIAL_C}
                  strokeDashoffset={DIAL_C * (1 - frac)}
                />
              </svg>
              <span>{phase === 'preview' ? '—' : seconds}</span>
            </div>

            <div className="dock-main">
              <input
                ref={inputRef}
                className="answer-input"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value)
                  if (rejected) setRejected(null)
                  if (fixed) setFixed(null)
                }}
                placeholder={phase === 'preview' ? 'get ready…' : 'type one answer…'}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                maxLength={80}
                disabled={phase === 'preview'}
                aria-label="Your answer"
              />
              <div className="dock-bar" aria-hidden="true">
                <i style={{ width: `${frac * 100}%` }} />
              </div>
              {fixed && (
                <p className="dock-note dock-fixed" role="status" aria-live="polite">
                  {fixed.kind === 'meaning' ? 'MEANING MATCH' : 'AUTOCORRECTED'} · “{fixed.raw}” → “
                  {fixed.display}” — press DIVE to send
                </p>
              )}
              {rejected && (
                <p className="dock-error">
                  “{rejected}” — no echo. try another. <span>the clock is running.</span>
                </p>
              )}
            </div>

            <button className="dive-btn" type="submit" disabled={phase === 'preview' || !input.trim()}>
              DIVE
            </button>
          </form>

          {phase === 'preview' && (
            <p className="preview-hint">
              look at it · the clock starts in <b>{Math.max(1, seconds)}</b>
            </p>
          )}
        </>
      )}

      {phase === 'feedback' && landed && (
        <button className="next-btn" onClick={advance}>
          {round + 1 >= total ? 'SURFACE ▲' : 'DESCEND ▼'}
        </button>
      )}

      {phase === 'done' && (
        <section className="done-layer">
          <div className="done-card">
            <p className="kicker">
              {dive.mode === 'endless'
                ? `∞ ENDLESS #${dive.diveNumber} COMPLETE`
                : dive.mode === 'archive'
                  ? `PRACTICE · DIVE #${dive.dayNumber}`
                  : dive.mode === 'pack'
                    ? `${dive.packName} · COMPLETE`
                    : `DIVE #${dive.dayNumber} COMPLETE`}
            </p>

            <div className="done-score">
              {score}
              <i>/ {MAX_DAY_SCORE}</i>
            </div>
            <p className="done-depth">{metres.toLocaleString()} METRES DOWN</p>
            <p className={`done-band tier-${band.tier}`}>{band.verdict}</p>

            <div className="share-grid" aria-hidden="true">
              {results.map((r, i) => (
                <span key={i}>{r.tier ? TIERS[r.tier].emoji : '⬛'}</span>
              ))}
            </div>

            <ul className="recap">
              {results.map((r, i) => (
                <li key={i}>
                  <span className="recap-prompt">{r.promptText}</span>
                  <span className="recap-answer">
                    {r.tier ? r.answer : 'miss'}
                    {r.tier && <em style={{ color: TIERS[r.tier].color }}>{TIERS[r.tier].name}</em>}
                    {r.corrected && (
                      <small className="recap-fixed">
                        {r.correction === 'meaning' ? 'meaning match' : 'autocorrected'}
                      </small>
                    )}
                  </span>
                  <span className="recap-points">{r.score}</span>
                </li>
              ))}
            </ul>

            <div className="done-actions">
              <button className="btn primary" onClick={share}>
                {copied ? 'COPIED ✓' : 'COPY RESULT'}
              </button>
              <button className="btn" onClick={onEndless}>
                ∞ DIVE AGAIN
              </button>
              {dive.mode === 'pack' ? (
                <button className="btn ghost" onClick={onPacks}>
                  MORE PACKS
                </button>
              ) : (
                <button className="btn ghost" onClick={onArchive}>
                  ⟲ ARCHIVE
                </button>
              )}
              <button className="btn ghost" onClick={onHome}>
                HUB ▲
              </button>
            </div>

            {dive.mode === 'archive' && (
              <p className="fineprint">not counted · your daily record and streak are untouched.</p>
            )}
            {dive.mode === 'endless' && <p className="fineprint">no purchase, no limit. dive as often as you want.</p>}
            {dive.mode === 'pack' && <p className="fineprint">packs are free here. all of them, always.</p>}
          </div>
          <Buddy id={buddy} size={54} className="done-buddy" />
        </section>
      )}

      <DepthRail score={score} />
    </div>
  )
}
