import { PROMPTS } from '../data/prompts'
import type { Prompt } from '../data/types'
import { ROUNDS_PER_DAY } from './tiers'

/** Day #1 of FATHOM. Day numbers and streaks count from here. */
export const EPOCH = '2026-08-01'

export function hashString(input: string): number {
  let h = 2166136261
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function localDateKey(d: Date = new Date()): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function utcDayNumber(dateKey: string): number {
  const [y, m, d] = dateKey.split('-').map(Number)
  return Math.floor(Date.UTC(y, m - 1, d) / 86_400_000)
}

export function dayNumberFor(dateKey: string): number {
  return utcDayNumber(dateKey) - utcDayNumber(EPOCH) + 1
}

export function shiftDate(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split('-').map(Number)
  const dt = new Date(Date.UTC(y, m - 1, d))
  dt.setUTCDate(dt.getUTCDate() + days)
  return dt.toISOString().slice(0, 10)
}

function shuffle<T>(items: T[], seed: number): T[] {
  const rand = mulberry32(seed)
  const pool = [...items]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool
}

/**
 * A dive should feel like seven different subjects, not seven letter variants.
 * At most three generated variants are allowed, and never two from the same
 * hand-written prompt ("countries starting with C" and "countries ending in A"
 * do not share a dive). There are always enough base prompts to fill the rest.
 */
const MAX_DERIVED_PER_DIVE = 3

function drawPrompts(seed: number): Prompt[] {
  const pool = shuffle(PROMPTS, seed)
  const picked: Prompt[] = []
  const sources = new Set<string>()
  let derived = 0

  for (const prompt of pool) {
    const source = prompt.sourceId ?? prompt.id
    if (sources.has(source)) continue
    if (prompt.sourceId && derived >= MAX_DERIVED_PER_DIVE) continue
    picked.push(prompt)
    sources.add(source)
    if (prompt.sourceId) derived++
    if (picked.length === ROUNDS_PER_DAY) break
  }
  return picked
}

export type DiveMode = 'daily' | 'endless' | 'archive' | 'pack'

export interface Dive {
  id: string
  mode: DiveMode
  date: string
  dayNumber: number
  /** sequential number for endless dives */
  diveNumber?: number
  packId?: string
  packName?: string
  prompts: Prompt[]
}

export interface Pack {
  id: string
  name: string
  blurb: string
  promptIds: string[]
}

/** Themed packs, in the spirit of the original's paid packs. All free here. */
export const PACKS: Pack[] = [
  {
    id: 'table',
    name: 'THE TABLE',
    blurb: 'things you eat, drink, and argue about',
    promptIds: ['hot-drink', 'pizza-topping', 'double-letter-food', 'cheese', 'kitchen-drawer', 'sandwich', 'cocktail'],
  },
  {
    id: 'screen',
    name: 'SCREEN TIME',
    blurb: 'magazines, games, films, and heroes',
    promptIds: ['magazine', 'scoreboard-info', 'tv-spinoff', 'board-game', 'long-film', 'card-game', 'olympic-sport', 'superhero'],
  },
  {
    id: 'wild',
    name: 'THE WILD',
    blurb: 'rivers, beasts, and far-off places',
    promptIds: ['elephant-country', 'river', 'fish-eater', 'ends-in-y', 'tree', 'dinosaur', 'capital-b', 'city-city'],
  },
  {
    id: 'objects',
    name: 'EVERYDAY OBJECTS',
    blurb: 'the ordinary stuff all around you',
    promptIds: ['microphone-device', 'instrument', 'winter-clothing', 'hotel-brand', 'lens-thing', 'programming-language', 'car-brand'],
  },
]

export function packById(id: string): Pack | undefined {
  return PACKS.find((p) => p.id === id)
}

export function dailyDive(dateKey: string): Dive {
  return {
    id: `daily:${dateKey}`,
    mode: 'daily',
    date: dateKey,
    dayNumber: dayNumberFor(dateKey),
    prompts: drawPrompts(hashString(`fathom:${dateKey}`)),
  }
}

export function archiveDive(dateKey: string): Dive {
  return { ...dailyDive(dateKey), id: `archive:${dateKey}`, mode: 'archive' }
}

export function endlessDive(diveNumber: number, seed: string): Dive {
  return {
    id: `endless:${seed}`,
    mode: 'endless',
    date: localDateKey(),
    dayNumber: dayNumberFor(localDateKey()),
    diveNumber,
    prompts: drawPrompts(hashString(`endless:${seed}`)),
  }
}

export function packDive(packId: string, seed: string): Dive {
  const pack = packById(packId) ?? PACKS[0]
  const prompts = pack.promptIds
    .map((id) => PROMPTS.find((p) => p.id === id))
    .filter((p): p is Prompt => Boolean(p))
  return {
    id: `pack:${pack.id}:${seed}`,
    mode: 'pack',
    date: localDateKey(),
    dayNumber: dayNumberFor(localDateKey()),
    packId: pack.id,
    packName: pack.name,
    prompts: shuffle(prompts, hashString(`pack:${pack.id}:${seed}`)).slice(0, ROUNDS_PER_DAY),
  }
}

export function newSeed(): string {
  if (typeof crypto !== 'undefined' && 'getRandomValues' in crypto) {
    const buf = new Uint32Array(2)
    crypto.getRandomValues(buf)
    return `${buf[0].toString(36)}${buf[1].toString(36)}`
  }
  return Math.random().toString(36).slice(2)
}

export function prettyDate(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
}
