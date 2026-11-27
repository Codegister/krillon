import type { TierId } from '../lib/tiers'
import type { Prompt } from './types'

/**
 * The big lists (countries, elements, animals) are easier to maintain as one
 * semicolon-separated string per tier. "|" still marks aliases of one answer,
 * exactly as in the hand-written prompt files.
 */
export function makePrompt(id: string, text: string, tiers: Record<TierId, string>): Prompt {
  return {
    id,
    text,
    answers: {
      plankton: split(tiers.plankton),
      tooclever: split(tiers.tooclever),
      schooler: split(tiers.schooler),
      rare: split(tiers.rare),
      deepcut: split(tiers.deepcut),
      pearl: split(tiers.pearl),
    },
  }
}

/**
 * The order answers are written in is the only ranking a hand-written list
 * needs: first the ones everybody blurts out, then the long tail. The helper
 * spreads that single list over the six rarity tiers so a new prompt costs one
 * readable line per answer instead of six tier headings to maintain.
 *
 *   rankedPrompt('mammal', 'Name a mammal', 'dog; cat; ...')
 *
 * `twist` is the out-of-the-box answer that is technically valid but makes
 * people grin ("spoon" for a tool). `gem` overrides the rarest answer.
 */
export function rankedPrompt(
  id: string,
  text: string,
  rawAnswers: string,
  options: { twist?: string; gem?: string } = {},
): Prompt {
  const all = split(rawAnswers)
  const find = (target?: string) =>
    target
      ? all.find((answer) => answer.split('|').some((alias) => alias.trim() === target)) ?? target
      : undefined
  const gem = find(options.gem) ?? all[all.length - 1]
  const twist = find(options.twist)
  const rest = all.filter((answer) => answer !== gem && answer !== twist)

  const answers: Record<TierId, string[]> = {
    plankton: [],
    tooclever: [],
    schooler: [],
    rare: [],
    deepcut: [],
    pearl: [gem],
  }

  if (twist) {
    answers.tooclever.push(twist)
    const counts = distribute(rest.length, [0.2, 0.35, 0.3, 0.15])
    assign(answers, ['plankton', 'schooler', 'rare', 'deepcut'], rest, counts)
  } else {
    const counts = distribute(rest.length, [0.16, 0.1, 0.28, 0.26, 0.2])
    assign(answers, ['plankton', 'tooclever', 'schooler', 'rare', 'deepcut'], rest, counts)
  }

  return { id, text, answers }
}

/**
 * Spread an already ordered answer list over all six tiers. Used for the
 * letter variants, where a subset of a validated prompt keeps its internal
 * order but has to fit the same rarity ladder.
 */
export function spreadPrompt(id: string, text: string, ordered: string[]): Prompt {
  const gem = ordered[ordered.length - 1]
  const rest = ordered.slice(0, -1)
  const counts = distribute(rest.length, [0.16, 0.1, 0.28, 0.26, 0.2])
  const answers: Record<TierId, string[]> = {
    plankton: [],
    tooclever: [],
    schooler: [],
    rare: [],
    deepcut: [],
    pearl: [gem],
  }
  assign(answers, ['plankton', 'tooclever', 'schooler', 'rare', 'deepcut'], rest, counts)
  return { id, text, answers }
}

export function split(raw: string): string[] {
  return raw
    .split(';')
    .map((answer) => answer.trim())
    .filter(Boolean)
}

/**
 * Split `n` entries across `weights`, giving every group at least one. The
 * counts always add up to exactly `n`; callers guarantee n >= weights.length.
 */
function distribute(n: number, weights: number[]): number[] {
  if (n < weights.length) {
    throw new Error(`need at least ${weights.length} answers, got ${n}`)
  }
  const total = weights.reduce((sum, weight) => sum + weight, 0)
  const exact = weights.map((weight) => (n * weight) / total)
  const counts = exact.map((value) => Math.max(1, Math.floor(value)))
  let sum = counts.reduce((a, b) => a + b, 0)

  while (sum < n) {
    let best = 0
    for (let i = 1; i < counts.length; i++) {
      if (exact[i] - counts[i] > exact[best] - counts[best]) best = i
    }
    counts[best]++
    sum++
  }
  while (sum > n) {
    let best = -1
    for (let i = 0; i < counts.length; i++) {
      if (counts[i] > 1 && (best === -1 || counts[i] > counts[best])) best = i
    }
    counts[best]--
    sum--
  }
  return counts
}

function assign(
  answers: Record<TierId, string[]>,
  tiers: TierId[],
  ordered: string[],
  counts: number[],
): void {
  let cursor = 0
  tiers.forEach((tier, i) => {
    answers[tier] = ordered.slice(cursor, cursor + counts[i])
    cursor += counts[i]
  })
}
