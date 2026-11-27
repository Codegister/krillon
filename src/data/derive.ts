import type { Prompt } from './types'
import type { DeepAnswers } from './deep-types'
import { normalize } from '../lib/answers'
import { TIER_ORDER } from '../lib/tiers'
import { spreadPrompt } from './compact'

/**
 * Letter variants. Every long hand-written list also answers "Name a country
 * starting with A", "Name a cheese ending in E" and so on, without the answers
 * being written out twice. A letter only becomes a prompt when the list holds
 * enough answers for it to be a fair question.
 *
 * The subset inherits the parent list's order (obvious → obscure), so the
 * rarity ladder inside "countries starting with G" still starts with Germany
 * and ends with a genuine deep cut.
 */
const MIN_PER_LETTER = 6

/** Prompts that already constrain a letter, or whose wording cannot take
 * "starting with X" without becoming a different (or impossible) question. */
const SKIP_START = new Set(['capital-b', 'ends-in-y', 'double-letter-food'])

/** Prompts that already say where a letter goes, or whose answers are mostly
 * phrases ("the lord of the rings...") where an ending letter is murky. */
const SKIP_END = new Set([
  'capital-b',
  'ends-in-y',
  'double-letter-food',
  'winter-clothing',
  'hotel-brand',
  'kitchen-drawer',
  'city-city',
  'long-film',
  'movie-2010s',
  'movie-soundtrack-song',
  'scoreboard-info',
  'microphone-device',
  'lens-thing',
  'tv-spinoff',
  'fish-eater',
  'elephant-country',
])

/** Overrides for prompts whose full sentence would misread once the letter
 * clause is appended. Everything else reuses its own wording. */
const NOUNS: Record<string, string> = {
  'movie-2010s': 'a live-action movie from the 2010s',
  'movie-soundtrack-song': 'a song from an animated movie',
  'city-city': 'a city containing “City”',
  'long-film': 'a movie at least two and a half hours long',
}

export function derivedPrompts(base: Prompt[]): Prompt[] {
  const derived: Prompt[] = []
  for (const prompt of base) {
    const noun = NOUNS[prompt.id] ?? prompt.text.replace(/^Name /, '')
    if (!SKIP_START.has(prompt.id)) {
      const deepGroups = groupDeep(prompt, (key) => key.match(/^[a-z]/)?.[0], () => true)
      for (const [letter, answers] of groupBy(prompt, (key) => key.match(/^[a-z]/)?.[0], () => true)) {
        if (answers.length < MIN_PER_LETTER) continue
        derived.push({
          ...spreadPrompt(
            `letter-${prompt.id}-${letter}`,
            `Name ${noun} starting with ${letter.toUpperCase()}`,
            answers,
          ),
          deep: deepGroups.get(letter),
          sourceId: prompt.id,
        })
      }
    }
    if (!SKIP_END.has(prompt.id) && noun.split(' ').length <= 5) {
      const allAnswers = Object.values(prompt.answers).flat()
      const single = (answer: string) => !/\s/.test(answer.split('|')[0].trim())
      const singleAnswers = allAnswers.filter(single)
      // “Ending in E” is only a clean question when the list is essentially
      // one-word answers; otherwise a right answer like “gall bladder” looks
      // like it should count but cannot be matched to a single last letter.
      if (allAnswers.length >= 20 && singleAnswers.length / allAnswers.length >= 0.8) {
        const deepGroups = groupDeep(
          prompt,
          (key) => key.replace(/[^a-z]/g, '').slice(-1),
          single,
        )
        for (const [letter, answers] of groupBy(
          prompt,
          (key) => key.replace(/[^a-z]/g, '').slice(-1),
          single,
        )) {
          if (answers.length < MIN_PER_LETTER) continue
          derived.push({
            ...spreadPrompt(
              `ends-${prompt.id}-${letter}`,
              `Name ${noun} ending in ${letter.toUpperCase()}`,
              answers,
            ),
            deep: deepGroups.get(letter),
            sourceId: prompt.id,
          })
        }
      }
    }
  }
  return derived
}

/** Group a prompt's answers by a letter, keeping the tier order (obvious →
 * obscure) inside each group. */
function groupBy(
  prompt: Prompt,
  letterOf: (normalized: string) => string | undefined,
  include: (answer: string) => boolean,
): Map<string, string[]> {
  const groups = new Map<string, string[]>()
  for (const tier of TIER_ORDER) {
    for (const answer of prompt.answers[tier] ?? []) {
      if (!include(answer)) continue
      const display = answer.split('|')[0].trim()
      const letter = letterOf(normalize(display))
      if (!letter) continue
      const group = groups.get(letter) ?? []
      group.push(answer)
      groups.set(letter, group)
    }
  }
  return new Map([...groups.entries()].sort())
}

/** Group a prompt's deep cuts by the same letter rule as its listed answers,
 * keeping each word in the tier the lexicon assigned it. */
function groupDeep(
  prompt: Prompt,
  letterOf: (normalized: string) => string | undefined,
  include: (answer: string) => boolean,
): Map<string, DeepAnswers> {
  const groups = new Map<string, DeepAnswers>()
  for (const tier of ['schooler', 'rare', 'deepcut'] as const) {
    for (const answer of prompt.deep?.[tier] ?? []) {
      if (!include(answer)) continue
      const letter = letterOf(normalize(answer))
      if (!letter) continue
      const group = groups.get(letter) ?? {}
      const list = group[tier] ?? []
      list.push(answer)
      group[tier] = list
      groups.set(letter, group)
    }
  }
  return groups
}
