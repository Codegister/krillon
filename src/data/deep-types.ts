import type { TierId } from '../lib/tiers'

/**
 * Extra answers the category lexicon recognises for a prompt. They are kept
 * out of the curated `answers` tiers so the hand-written bank stays readable,
 * and the matcher indexes them after the curated answers so a listed answer
 * always keeps its curated tier.
 */
export type DeepAnswers = Partial<Record<TierId, string[]>>
