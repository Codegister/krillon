import type { Prompt } from '../data/types'
import type { TierId } from './tiers'

/**
 * Answer matching, modelled on the original game's behaviour:
 *  - one answer per prompt
 *  - plurals count as the same answer
 *  - any alias of an answer scores
 *  - a near-miss returns a correction to resubmit (it is never auto-accepted)
 *  - an unknown answer is a miss ("no echo"), which costs time but no points
 */

// "+" and "#" survive normalisation so that C++ and C# stay distinct answers.
const EDGE_PUNCT = /[^a-z0-9\s+#]/g
const ARTICLES = /\b(the|a|an)\b/g

export function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(EDGE_PUNCT, ' ')
    .replace(ARTICLES, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function singular(word: string): string {
  const s = word
  if (s.length <= 3) return s
  if (s.endsWith('ies') && s.length > 4) return `${s.slice(0, -3)}y`
  if (/(ses|xes|zes|ches|shes|sses)$/.test(s)) return s.slice(0, -2)
  if (s.endsWith('s') && !s.endsWith('ss') && !s.endsWith('us') && !s.endsWith('is')) return s.slice(0, -1)
  return s
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0
  if (!a.length) return b.length
  if (!b.length) return a.length
  let prev = new Array<number>(b.length + 1)
  let cur = new Array<number>(b.length + 1)
  for (let j = 0; j <= b.length; j++) prev[j] = j
  for (let i = 1; i <= a.length; i++) {
    cur[0] = i
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost)
    }
    ;[prev, cur] = [cur, prev]
  }
  return prev[b.length]
}

export interface Entry {
  tier: TierId
  display: string
}

export interface Index {
  keys: Map<string, Entry>
  /** longest key, used to skip hopeless comparisons */
  longest: number
}

export function buildIndex(prompt: Prompt): Index {
  const keys = new Map<string, Entry>()
  for (const [tier, list] of Object.entries(prompt.answers) as [TierId, string[]][]) {
    for (const raw of list) {
      const aliases = raw.split('|').map((a) => a.trim()).filter(Boolean)
      const display = aliases[0]
      for (const alias of aliases) {
        const base = normalize(alias)
        if (!base) continue
        if (!keys.has(base)) keys.set(base, { tier, display })
        const trimmed = singular(base)
        if (trimmed !== base && !keys.has(trimmed)) keys.set(trimmed, { tier, display })
      }
    }
  }
  let longest = 0
  for (const k of keys.keys()) longest = Math.max(longest, k.length)
  return { keys, longest }
}

export type Verdict =
  | { kind: 'hit'; tier: TierId; display: string }
  | { kind: 'correct'; tier: TierId; display: string; suggestion: string }
  | { kind: 'miss' }

const MISS: Verdict = { kind: 'miss' }

/**
 * Generous autocorrect: one edit for short words, two for long ones — the same
 * latitude the original's FAQ describes ("being a letter or two off one of them").
 */
function toleranceFor(length: number): number {
  if (length >= 9) return 2
  if (length >= 5) return 1
  return 0
}

export function judge(index: Index, raw: string): Verdict {
  const n = normalize(raw)
  if (!n) return MISS

  // Exact lookups run before any length guard: "c" and "r" are real answers.
  const exact = index.keys.get(n)
  if (exact) return { kind: 'hit', tier: exact.tier, display: exact.display }

  const trimmed = singular(n)
  const singularHit = index.keys.get(trimmed)
  if (singularHit) return { kind: 'hit', tier: singularHit.tier, display: singularHit.display }

  // Fuzzy correction needs something to work with.
  if (n.length < 4) return MISS

  let best: { key: string; entry: Entry; distance: number } | null = null
  for (const [key, entry] of index.keys) {
    if (Math.abs(key.length - n.length) > 2) continue
    const tolerance = Math.min(toleranceFor(key.length), toleranceFor(n.length))
    if (tolerance === 0) continue
    const distance = levenshtein(n, key)
    if (distance === 0 || distance > tolerance) continue
    if (
      !best ||
      distance < best.distance ||
      (distance === best.distance && key.length < best.key.length)
    ) {
      best = { key, entry, distance }
    }
  }

  if (best) {
    return {
      kind: 'correct',
      tier: best.entry.tier,
      display: best.entry.display,
      suggestion: best.entry.display,
    }
  }

  return MISS
}

export function tierEmoji(tier: TierId | null): string {
  return tier ? { plankton: '🫧', tooclever: '🤡', schooler: '🐟', rare: '🦑', deepcut: '🏮', pearl: '🌟' }[tier] : '⬛'
}
