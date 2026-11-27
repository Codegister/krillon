import type { TierId } from '../lib/tiers'
import { TIER_ORDER } from '../lib/tiers'
import { normalize } from '../lib/answers'
import type { Prompt } from './types'
import { PROMPTS_1 } from './prompts-1'
import { PROMPTS_2 } from './prompts-2'
import { PROMPTS_3 } from './prompts-3'
import { PROMPTS_4 } from './prompts-4'
import { PROMPTS_5 } from './prompts-5'
import { PROMPTS_6 } from './prompts-6'
import { PROMPTS_7 } from './prompts-7'
import { PROMPTS_8 } from './prompts-8'
import { PROMPTS_9 } from './prompts-9'
import { PROMPTS_10 } from './prompts-10'
import { PROMPTS_11 } from './prompts-11'
import { PROMPTS_12 } from './prompts-12'
import { PROMPTS_13 } from './prompts-13'
import { PROMPTS_14 } from './prompts-14'
import { derivedPrompts } from './derive'

const RAW_PROMPTS: Prompt[] = [
  ...PROMPTS_1,
  ...PROMPTS_2,
  ...PROMPTS_3,
  ...PROMPTS_4,
  ...PROMPTS_5,
  ...PROMPTS_6,
  ...PROMPTS_7,
  ...PROMPTS_8,
  ...PROMPTS_9,
  ...PROMPTS_10,
  ...PROMPTS_11,
  ...PROMPTS_12,
  ...PROMPTS_13,
  ...PROMPTS_14,
]

/**
 * Broad prompts borrow every answer from their specialist children. "Name an
 * animal" is the union of mammals, birds, reptiles, fish and the rest, so a
 * player who says "caracal" or "serval" is right there too, not only on the
 * big-cat prompt.
 */
const CHILDREN: Record<string, string[]> = {
  animal: [
    'mammal',
    'big-cat',
    'bear',
    'whale',
    'primate',
    'marsupial',
    'rodent',
    'canine',
    'mustelid',
    'reptile',
    'snake',
    'lizard',
    'turtle',
    'amphibian',
    'frog',
    'fish',
    'shark',
    'insect',
    'butterfly',
    'spider',
    'crustacean',
    'mollusk',
    'cephalopod',
    'bird',
    'bird-of-prey',
    'flightless-bird',
    'penguin',
    'farm-animal',
    'endangered-animal',
    'venomous-animal',
    'nocturnal-animal',
  ],
  bird: ['bird-of-prey', 'flightless-bird', 'penguin'],
  fish: ['shark'],
  reptile: ['snake', 'lizard', 'turtle'],
  amphibian: ['frog'],
  fruit: ['tropical-fruit', 'citrus', 'berry'],
  vegetable: ['root-vegetable', 'leafy-green'],
}

/** Keep a parent prompt's own cheeky answers (human for animal, tomato for
 * fruit) but do not inherit a child's joke answer that is not a member of the
 * parent category at all ("loan shark" is not an animal). */
const SKIP_CHILD_TWISTS = new Set(['animal', 'bird', 'fish', 'reptile', 'amphibian', 'vegetable'])

const byId = new Map(RAW_PROMPTS.map((prompt) => [prompt.id, prompt]))

function unionPrompt(base: Prompt, children: Prompt[]): Prompt {
  const answers: Record<TierId, string[]> = {
    plankton: [],
    tooclever: [],
    schooler: [],
    rare: [],
    deepcut: [],
    pearl: [],
  }
  const seen = new Set<string>()
  let hasGem = false

  for (const tier of TIER_ORDER) {
    for (const source of [base, ...children]) {
      if (tier === 'tooclever' && source !== base && SKIP_CHILD_TWISTS.has(base.id)) continue
      for (const raw of source.answers[tier] ?? []) {
        const keys = raw
          .split('|')
          .map((alias) => normalize(alias))
          .filter(Boolean)
        if (keys.length === 0 || keys.some((key) => seen.has(key))) continue
        keys.forEach((key) => seen.add(key))

        // The union still needs exactly one gem. Extra child gems become deep
        // cuts rather than a second pearl.
        if (tier === 'pearl') {
          if (hasGem) {
            answers.deepcut.push(raw)
          } else {
            answers.pearl.push(raw)
            hasGem = true
          }
          continue
        }
        answers[tier].push(raw)
      }
    }
  }

  // A merged bank still needs all six rungs. If a child list happened to
  // cover a parent's whole Too Clever rung through aliases, borrow one answer
  // from the largest remaining tier rather than leaving a hole.
  for (const tier of TIER_ORDER) {
    if (answers[tier].length > 0) continue
    const donors = TIER_ORDER.filter(
      (donor) => donor !== tier && donor !== 'pearl' && answers[donor].length > 1,
    ).sort((a, b) => answers[b].length - answers[a].length)
    if (donors.length > 0) answers[tier].push(answers[donors[0]].pop()!)
  }

  return { id: base.id, text: base.text, answers }
}

/** The hand-written bank, with broad prompts widened by their children. */
export const BASE_PROMPTS: Prompt[] = RAW_PROMPTS.map((prompt) => {
  const children = CHILDREN[prompt.id]
  if (!children) return prompt
  return unionPrompt(
    prompt,
    children.map((id) => byId.get(id)).filter((child): child is Prompt => Boolean(child)),
  )
})

/** Everything the dive can draw: the hand-written prompts plus the letter
 * variants generated from their lists. */
export const PROMPTS: Prompt[] = [...BASE_PROMPTS, ...derivedPrompts(BASE_PROMPTS)]
