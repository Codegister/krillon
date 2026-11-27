import type { TierId } from '../lib/tiers'
import type { DeepAnswers } from './deep-types'

export interface Prompt {
  id: string
  text: string
  /** Answers in each rarity tier. Use "|" to separate aliases of one answer. */
  answers: Record<TierId, string[]>
  /** Answers recognised by the category lexicon but not listed in a tier. */
  deep?: DeepAnswers
  /** Set on generated letter variants: the hand-written prompt they came from. */
  sourceId?: string
}
