import { PROMPTS } from '../data/prompts'
import type { Prompt } from '../data/types'

/** Puffer Party rules, taken from the original's FAQ and client constants. */
export const FUSE_MIN = 10_000
export const FUSE_MAX = 30_000
/** A handoff never leaves the next player with less than this. */
export const FUSE_FLOOR = 8_000
export const PARTY_HEARTS = 3
export const PARTY_MIN_PLAYERS = 2
export const PARTY_MAX_PLAYERS = 6

export interface Seat {
  id: string
  name: string
  hearts: number
}

export interface Handoff {
  to: number
  remaining: number
}

export function randomFuse(): number {
  return FUSE_MIN + Math.floor(Math.random() * (FUSE_MAX - FUSE_MIN + 1))
}

export function pickPrompt(seen: string[]): Prompt {
  const pool = PROMPTS.filter((p) => !seen.includes(p.id))
  const list = pool.length ? pool : PROMPTS
  return list[Math.floor(Math.random() * list.length)]
}

export function nextAlive(seats: Seat[], from: number): number {
  for (let step = 1; step <= seats.length; step++) {
    const i = (from + step) % seats.length
    if (seats[i].hearts > 0) return i
  }
  return from
}

export function aliveCount(seats: Seat[]): number {
  return seats.filter((s) => s.hearts > 0).length
}

export function makeSeats(names: string[]): Seat[] {
  return names.map((name, i) => ({
    id: `seat-${i}-${Math.random().toString(36).slice(2, 6)}`,
    name: name.trim() || `PLAYER ${i + 1}`,
    hearts: PARTY_HEARTS,
  }))
}

/** A shared, hidden fuse: returns the remaining time after a pass, with the floor applied. */
export function carry(remaining: number): number {
  return Math.max(FUSE_FLOOR, Math.round(remaining))
}
