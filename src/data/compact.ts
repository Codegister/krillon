import type { TierId } from '../lib/tiers'
import type { Prompt } from './types'

/**
 * The big lists (countries, elements, animals) are easier to maintain as one
 * semicolon-separated string per tier. "|" still marks aliases of one answer,
 * exactly as in the hand-written prompt files.
 */
export function makePrompt(id: string, text: string, tiers: Record<TierId, string>): Prompt {
  const split = (raw: string) =>
    raw
      .split(';')
      .map((answer) => answer.trim())
      .filter(Boolean)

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
