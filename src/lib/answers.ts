import type { Prompt } from '../data/types'
import { SYNONYM_GROUPS } from '../data/synonyms'
import type { TierId } from './tiers'

/**
 * Answer matching, modelled on the original game's behaviour:
 *  - one answer per prompt
 *  - plurals count as the same answer
 *  - any alias of an answer scores
 *  - an answer a letter or two off an accepted answer (or one of its aliases)
 *    is autocorrected into that answer; the dive writes the accepted word back
 *    into the box so the player can read it before sending
 *  - a word that means the same thing as an accepted answer is caught too,
 *    marked as a meaning match rather than a spelling correction
 *  - an answer that is not close to anything is a miss ("no echo"), which costs
 *    time but no points
 *
 * The original checks answers on its server, so its matcher cannot be read out
 * of the client bundle. The behaviour below is reverse-engineered from the
 * game's own FAQ ("autocorrect checks those aliases too, so being a letter or
 * two off one of them can turn your guess into something you weren't
 * expecting"; its example is "sea monkey" → the alias "sea donkey" of
 * Threebanded Sheephead) and from the way players see a different name appear
 * in the result instead of a "did you mean" prompt.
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

/** every term a given term can stand in for, across all meaning groups */
const SYNONYMS = (() => {
  const map = new Map<string, string[]>()
  for (const group of SYNONYM_GROUPS) {
    const terms = [...new Set(group.map(normalize).filter(Boolean))]
    for (const term of terms) {
      const list = map.get(term) ?? []
      for (const other of terms) {
        if (other !== term && !list.includes(other)) list.push(other)
      }
      map.set(term, list)
    }
  }
  return map
})()

/**
 * Optimal-string-alignment Damerau–Levenshtein distance: inserting, deleting,
 * substituting or swapping two adjacent letters all count as one typo, which
 * is what "a letter or two off" means to a player typing quickly.
 */
function editDistance(a: string, b: string): number {
  const n = a.length
  const m = b.length
  if (!n) return m
  if (!m) return n
  const width = m + 1
  const d = new Uint16Array((n + 1) * width)
  for (let i = 0; i <= n; i++) d[i * width] = i
  for (let j = 0; j <= m; j++) d[j] = j
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const cost = a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1
      let v = Math.min(
        d[(i - 1) * width + j] + 1,
        d[i * width + j - 1] + 1,
        d[(i - 1) * width + j - 1] + cost,
      )
      if (
        i > 1 &&
        j > 1 &&
        a.charCodeAt(i - 1) === b.charCodeAt(j - 2) &&
        a.charCodeAt(i - 2) === b.charCodeAt(j - 1)
      ) {
        v = Math.min(v, d[(i - 2) * width + j - 2] + 1)
      }
      d[i * width + j] = v
    }
  }
  return d[n * width + m]
}

/**
 * One edit for ordinary words, two for long ones. Short answers (three letters
 * or fewer) are left alone: "cat" is one edit from far too many real answers.
 */
function toleranceFor(length: number): number {
  if (length < 4) return 0
  if (length < 8) return 1
  return 2
}

function sharedPrefix(a: string, b: string): number {
  let i = 0
  while (i < a.length && i < b.length && a.charCodeAt(i) === b.charCodeAt(i)) i++
  return i
}

export interface Entry {
  tier: TierId
  display: string
}

export interface Index {
  keys: Map<string, Entry>
  /**
   * Synonyms of this prompt's accepted answers. A hit here is accepted, but
   * labelled as a meaning match; real answers always win first.
   */
  soft: Map<string, Entry>
  /** longest key, used to skip hopeless comparisons */
  longest: number
  /** the dinosaur prompt accepts plausible genus names it has not listed */
  dinosaur: boolean
}

/*
 * "Name a dinosaur" is the one prompt where players can produce a real genus
 * that no hand-written list will contain. These endings cover the great
 * majority of published dinosaur names, so a niche answer such as
 * "nigersaurus" (or a genus added after this bank was written) still scores.
 */
const DINOSAUR_SUFFIXES = [
  'saurus',
  'raptor',
  'ceratops',
  'dactyl',
  'pteryx',
  'mimus',
  'suchus',
  'venator',
  'titan',
  'pelta',
  'gnathus',
  'rhynchus',
  'cephale',
  'lophus',
  'spondylus',
  'don',
  'ornis',
  'avis',
  'cheirus',
  'tops',
  'ops',
  'odus',
  'odon',
  'dromeus',
  'onyx',
  'podos',
  'urus',
  'cephalus',
  'ceras',
  'pterus',
  'rhynchos',
  'sternum',
  'thorax',
]

function looksLikeDinosaur(name: string): boolean {
  if (name.length < 7 || name.includes(' ')) return false
  return DINOSAUR_SUFFIXES.some((suffix) => name.endsWith(suffix))
}

export function buildIndex(prompt: Prompt): Index {
  const keys = new Map<string, Entry>()
  const soft = new Map<string, Entry>()

  const addKey = (key: string, entry: Entry) => {
    if (key && !keys.has(key)) keys.set(key, entry)
  }

  for (const [tier, list] of Object.entries(prompt.answers) as [TierId, string[]][]) {
    for (const raw of list) {
      const aliases = raw.split('|').map((a) => a.trim()).filter(Boolean)
      const display = aliases[0]
      const entry: Entry = { tier, display }
      for (const alias of aliases) {
        const base = normalize(alias)
        if (!base) continue
        addKey(base, entry)
        const trimmed = singular(base)
        if (trimmed !== base) addKey(trimmed, entry)
      }
    }
  }

  /*
   * Category deep cuts are indexed after the curated tiers, so a listed answer
   * always keeps the tier the hand-written bank gave it. A deep cut also
   * answers its singular/plural form, just like a listed answer.
   */
  for (const [tier, list] of Object.entries(prompt.deep ?? {}) as [TierId, string[]][]) {
    for (const raw of list) {
      const aliases = raw.split('|').map((a) => a.trim()).filter(Boolean)
      const display = aliases[0]
      const entry: Entry = { tier, display }
      for (const alias of aliases) {
        const base = normalize(alias)
        if (!base) continue
        addKey(base, entry)
        const trimmed = singular(base)
        if (trimmed !== base) addKey(trimmed, entry)
      }
    }
  }

  /*
   * Meaning aliases are prompt-local. "java" can stand in for coffee this
   * round, but it is never added as a real key, and it never displaces an
   * answer or alias that the prompt already accepts (those keep their tier).
   */
  for (const [key, entry] of [...keys]) {
    const group = SYNONYMS.get(key)
    if (!group) continue
    for (const member of group) {
      for (const form of [member, singular(member)]) {
        if (!form || keys.has(form) || soft.has(form)) continue
        soft.set(form, entry)
      }
    }
  }

  let longest = 0
  for (const k of [...keys.keys(), ...soft.keys()]) longest = Math.max(longest, k.length)
  return { keys, soft, longest, dinosaur: prompt.id === 'dinosaur' }
}

export type Correction = 'spelling' | 'meaning'

export type Verdict =
  | {
      kind: 'hit'
      tier: TierId
      /** the accepted answer, which may differ from what was typed */
      display: string
      /** true when the guess was corrected into this answer */
      corrected: boolean
      /** why it was corrected: a typo or a synonym */
      correction?: Correction
    }
  | { kind: 'miss' }

const MISS: Verdict = { kind: 'miss' }

export function judge(index: Index, raw: string): Verdict {
  const n = normalize(raw)
  if (!n) return MISS

  // Exact lookups run before any length guard: "c" and "r" are real answers.
  const exact = index.keys.get(n)
  if (exact) return { kind: 'hit', tier: exact.tier, display: exact.display, corrected: false }

  const trimmed = singular(n)
  const singularHit = index.keys.get(trimmed)
  if (singularHit) {
    return { kind: 'hit', tier: singularHit.tier, display: singularHit.display, corrected: false }
  }

  // A synonym is a meaning match, not a typo. This also runs before the
  // length guard, so short slang like "joe" works.
  const softExact = index.soft.get(n) ?? (trimmed !== n ? index.soft.get(trimmed) : undefined)
  if (softExact) {
    return {
      kind: 'hit',
      tier: softExact.tier,
      display: softExact.display,
      corrected: true,
      correction: 'meaning',
    }
  }

  // A real but unlisted dinosaur genus still counts; there are hundreds of
  // valid names and no static list will ever hold them all.
  if (index.dinosaur && looksLikeDinosaur(n)) {
    return { kind: 'hit', tier: 'deepcut', display: raw.trim(), corrected: false }
  }

  // Spelling autocorrect needs something to work with.
  if (n.length < 4) return MISS

  let best: { key: string; entry: Entry; distance: number; prefix: number; meaning: boolean } | null = null
  const sources = [
    { map: index.keys, meaning: false },
    { map: index.soft, meaning: true },
  ]
  for (const source of sources) {
    for (const [key, entry] of source.map) {
      if (Math.abs(key.length - n.length) > 2) continue
      const tolerance = Math.min(toleranceFor(n.length), toleranceFor(key.length))
      if (tolerance === 0) continue
      const distance = editDistance(n, key)
      if (distance === 0 || distance > tolerance) continue
      const prefix = sharedPrefix(n, key)
      if (
        !best ||
        distance < best.distance ||
        // at the same distance a real answer beats a synonym
        (distance === best.distance && best.meaning && !source.meaning) ||
        (distance === best.distance && best.meaning === source.meaning && prefix > best.prefix) ||
        (distance === best.distance && best.meaning === source.meaning && prefix === best.prefix && key < best.key)
      ) {
        best = { key, entry, distance, prefix, meaning: source.meaning }
      }
    }
  }

  // The original silently accepts the corrected answer. FATHOM still returns
  // it as a hit, but DiveView writes the accepted word back into the answer
  // box so a near miss like "cofee" is visible before it is sent again.
  if (best) {
    return {
      kind: 'hit',
      tier: best.entry.tier,
      display: best.entry.display,
      corrected: true,
      correction: best.meaning ? 'meaning' : 'spelling',
    }
  }

  return MISS
}

export function tierEmoji(tier: TierId | null): string {
  return tier ? { plankton: '🫧', tooclever: '🤡', schooler: '🐟', rare: '🦑', deepcut: '🏮', pearl: '🌟' }[tier] : '⬛'
}
