import type { TierId } from '../lib/tiers'

export interface Prompt {
  id: string
  text: string
  /** Answers in each rarity tier. Use "|" to separate aliases of one answer. */
  answers: Record<TierId, string[]>
}
