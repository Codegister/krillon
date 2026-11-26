import { useEffect, useMemo, useRef, useState } from 'react'
import { buildIndex, judge } from '../lib/answers'
import type { Dive } from '../lib/dive'
import { prettyDate } from '../lib/dive'
import { playSound } from '../lib/sfx'
import type { BuddyId, DiveRecord, RoundResult } from '../lib/storage'
import { MAX_DAY_SCORE, METRES_PER_POINT, TIERS, bandFor } from '../lib/tiers'
import Buddy from './Buddy'
import DepthRail from './DepthRail'
import Scene from './Scene'

const PREVIEW_MS = 3000
const ANSWER_MS = 25_000
const DIAL_R = 20
const DIAL_C = 2 * Math.PI * DIAL_R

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
  const [correction, setCorrection] = useState<string | null>(null)
  const [deadline, setDeadline] = useState<number | null>(null)
  const [now, setNow] = useState(() => Date.now())
  const [copied, setCopied] = useState(false)

  const saved = useRef(false)
  const pausedAt = useRef<number | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const indexes = useMemo(() => dive.prompts.map((p) => buildIndex(p)), [dive])
  const prompt = dive.prompts[round]
  const index = indexes[round]
  const total = dive.prompts.length
  const score = results.reduce((sum, r) => sum + r.score, 0)
  const metres = score * METRES_PER_POINT
  const band = bandFor(score)
  const current = results[round]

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
      pushResult({
        promptId: prompt.id,
        promptText: prompt.text,
        raw: '',
        answer: '—',
        tier: null,
        score: 0,
        msLeft: 0,
      })
      playSound('miss', !sound)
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

  function pushResult(result: RoundResult) {
    setResults((prev) => (prev.length > round ? prev : [...prev, result]))
    setDeadline(null)
    setRejected(null)
    setCorrection(null)
    setPhase('feedback')
    setInput('')
  }

  function submit(raw: string) {
    if (phase !== 'answering') return
    const trimmed = raw.trim()
    const verdict = judge(index, trimmed)

    if (verdict.kind === 'miss') {
      setRejected(trimmed)
      playSound('miss', !sound)
      return
    }
    if (verdict.kind === 'correct') {
      setCorrection(verdict.suggestion)
      setInput(verdict.suggestion)
      setRejected(null)
      inputRef.current?.focus()
      return
    }
    playSound('hit', !sound)
    pushResult({
      promptId: prompt.id,
      promptText: prompt.text,
      raw: trimmed,
      answer: verdict.display,
      tier: verdict.tier,
      score: TIERS[verdict.tier].score,
      msLeft: deadline ? Math.max(0, deadline - Date.now()) : 0,
    })
  }

  function advance() {
    const next = round + 1
    if (next >= total) {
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
      playSound('win', !sound)
      return
    }
    setRound(next)
    setInput('')
    setRejected(null)
    setCorrection(null)
    setPhase('preview')
    setNow(Date.now())
    setDeadline(Date.now() + PREVIEW_MS)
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
    <div className="stage dive">
      <Scene mode="under" depth={score / MAX_DAY_SCORE} />

      <header className="hud">
        <div className="hud-box">
          <span className="hud-label">DEPTH</span>
          <span className="hud-value">
            {metres.toLocaleString()}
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
                  className={`pip ${done ? 'done' : ''} ${i === round && phase !== 'done' ? 'active' : ''} ${done && !done.tier ? 'missed' : ''}`}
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
          <span className="hud-value">{score}</span>
        </div>
      </header>

      <div className="stage-tools">
        <button className="icon-btn" onClick={onHome} aria-label="Leave the dive">
          ◀
        </button>
      </div>

      <p className="dive-where">
        {where} · {prettyDate(dive.date)}
      </p>

      {(phase === 'preview' || phase === 'answering') && (
        <>
          <section className="prompt-card" key={prompt.id}>
            <p className="prompt-kicker">
              PROMPT {round + 1} OF {total}
            </p>
            <h1 className="prompt-text">{prompt.text}</h1>
            <p className="prompt-hint">▼ rarer answers sink deeper ▼</p>
          </section>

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
                  if (correction) setCorrection(null)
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
              {rejected && (
                <p className="dock-error">
                  “{rejected}” — no echo. try another. <span>the clock is running.</span>
                </p>
              )}
              {correction && (
                <p className="dock-note">
                  did you mean <b>{correction}</b>? send it again.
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

      {phase === 'feedback' && current && (
        <section className="verdict-layer">
          <div className={`verdict-body tier-${current.tier ?? 'miss'}`}>
            <p className="verdict-word">{current.tier ? TIERS[current.tier].name : 'NOTHING LANDED'}</p>
            <p className="verdict-points">+{current.score} PTS</p>
            <p className="verdict-sub">
              {current.tier ? TIERS[current.tier].blurb : 'the clock beat you to it.'}
            </p>
            {current.tier && (
              <p className="verdict-answer">
                you said <b>{current.answer}</b>
                {current.raw && current.raw.toLowerCase() !== current.answer.toLowerCase() && (
                  <span> (from “{current.raw}”)</span>
                )}
              </p>
            )}
          </div>
          <button className="next-btn" onClick={advance}>
            {round + 1 >= total ? 'SURFACE ▲' : 'DESCEND ▼'}
          </button>
        </section>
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
