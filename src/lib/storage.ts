import type { TierId } from './tiers'

export interface RoundResult {
  promptId: string
  promptText: string
  raw: string
  answer: string
  tier: TierId | null
  score: number
  msLeft: number
}

export interface DiveRecord {
  key: string
  mode: 'daily' | 'endless' | 'archive'
  date: string
  dayNumber: number
  diveNumber?: number
  score: number
  results: RoundResult[]
  finishedAt: number
}

export interface Progress {
  version: 1
  daily: Record<string, DiveRecord>
  archive: Record<string, DiveRecord>
  endlessCount: number
  endlessBest: number
  streak: number
  lastDailyDate: string | null
  totalDives: number
  /** the endless dive in progress, so a refresh does not reroll it */
  pendingEndless: { seed: string; diveNumber: number } | null
}

const KEY = 'fathom:progress:v1'

const EMPTY: Progress = {
  version: 1,
  daily: {},
  archive: {},
  endlessCount: 0,
  endlessBest: 0,
  streak: 0,
  lastDailyDate: null,
  totalDives: 0,
  pendingEndless: null,
}

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { ...EMPTY }
    const parsed = JSON.parse(raw) as Partial<Progress>
    if (!parsed || parsed.version !== 1) return { ...EMPTY }
    return { ...EMPTY, ...parsed, daily: parsed.daily ?? {}, archive: parsed.archive ?? {} }
  } catch {
    return { ...EMPTY }
  }
}

export function saveProgress(p: Progress): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(p))
  } catch {
    /* storage full or blocked — the game still plays, it just will not remember */
  }
}

export function recordDive(p: Progress, record: DiveRecord): Progress {
  const next: Progress = {
    ...p,
    daily: { ...p.daily },
    archive: { ...p.archive },
    totalDives: p.totalDives + 1,
  }

  if (record.mode === 'daily') {
    if (!next.daily[record.date]) {
      const yesterday = new Date(`${record.date}T00:00:00Z`)
      yesterday.setUTCDate(yesterday.getUTCDate() - 1)
      const yKey = yesterday.toISOString().slice(0, 10)
      const keepsStreak = next.lastDailyDate === yKey || next.lastDailyDate === record.date
      next.streak = keepsStreak ? Math.max(1, next.streak) + (next.lastDailyDate === record.date ? 0 : 1) : 1
      next.lastDailyDate = record.date
    }
    next.daily[record.date] = record
  } else if (record.mode === 'endless') {
    next.endlessCount = Math.max(next.endlessCount, record.diveNumber ?? 0)
    next.endlessBest = Math.max(next.endlessBest, record.score)
    next.pendingEndless = null
  } else {
    next.archive[record.date] = record
  }

  return next
}

export function clearAll(): Progress {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* ignore */
  }
  return { ...EMPTY }
}

export function bestDive(p: Progress): number {
  return Object.values(p.daily).reduce((best, r) => Math.max(best, r.score), p.endlessBest)
}
