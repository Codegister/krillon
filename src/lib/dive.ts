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

function drawPrompts(seed: number): Prompt[] {
  const rand = mulberry32(seed)
  const pool = [...PROMPTS]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, ROUNDS_PER_DAY)
}

export interface Dive {
  id: string
  mode: 'daily' | 'endless' | 'archive'
  date: string
  dayNumber: number
  /** sequential number for endless dives */
  diveNumber?: number
  prompts: Prompt[]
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
