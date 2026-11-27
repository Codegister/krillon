import type { TierId } from '../lib/tiers'

export interface Prompt {
  id: string
  text: string
  /** Answers in each rarity tier. Use "|" to separate aliases of one answer. */
  answers: Record<TierId, string[]>
  /** Set on generated letter variants: the hand-written prompt they came from. */
  sourceId?: string
}
