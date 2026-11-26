export type TierId = 'plankton' | 'tooclever' | 'schooler' | 'rare' | 'deepcut' | 'pearl'

export interface Tier {
  id: TierId
  name: string
  score: number
  emoji: string
  blurb: string
  /** relative depth of the answer, 0 (surface) – 1 (trench) */
  depth: number
  color: string
}

export const TIERS: Record<TierId, Tier> = {
  plankton: {
    id: 'plankton',
    name: 'Plankton',
    score: 10,
    emoji: '🫧',
    blurb: 'The answer everyone blurts out.',
    depth: 0.08,
    color: '#8fa3c4',
  },
  tooclever: {
    id: 'tooclever',
    name: 'Too Clever',
    score: 15,
    emoji: '🤡',
    blurb: 'A famously “obscure” pick. Everyone reaches for it.',
    depth: 0.18,
    color: '#ff9f43',
  },
  schooler: {
    id: 'schooler',
    name: 'Schooler',
    score: 30,
    emoji: '🐟',
    blurb: 'Solid. Swimming with the school.',
    depth: 0.36,
    color: '#4de3ff',
  },
  rare: {
    id: 'rare',
    name: 'Rare',
    score: 60,
    emoji: '🦑',
    blurb: 'Genuinely uncommon. Nice pull.',
    depth: 0.6,
    color: '#ff5252',
  },
  deepcut: {
    id: 'deepcut',
    name: 'Deep Cut',
    score: 85,
    emoji: '🏮',
    blurb: 'True obscurity. Few come back from here.',
    depth: 0.82,
    color: '#9d7bff',
  },
  pearl: {
    id: 'pearl',
    name: 'One in a Fathom',
    score: 100,
    emoji: '🌟',
    blurb: 'The designated gem. Trench floor.',
    depth: 0.97,
    color: '#ffd166',
  },
}

export const TIER_ORDER: TierId[] = [
  'plankton',
  'tooclever',
  'schooler',
  'rare',
  'deepcut',
  'pearl',
]

export const ROUNDS_PER_DAY = 7
export const MAX_DAY_SCORE = 700
export const METRES_PER_POINT = 10
export const MISS_EMOJI = '⬛'

export interface Band {
  min: number
  tier: TierId
  range: string
  verdict: string
}

export const SCORE_BANDS: Band[] = [
  { min: 0, tier: 'plankton', range: '0–150', verdict: 'Plankton. Plenty of ocean left down there.' },
  { min: 151, tier: 'schooler', range: '151–250', verdict: 'Schooler. Swimming with the school.' },
  { min: 251, tier: 'rare', range: '251–350', verdict: 'Rare. Below the thermocline. Nice.' },
  { min: 351, tier: 'deepcut', range: '351–449', verdict: 'Deep cut. Seriously deep dive.' },
  { min: 450, tier: 'pearl', range: '450+', verdict: 'One in a fathom. Trench dweller. Absurd.' },
]

export function bandFor(score: number): Band {
  return [...SCORE_BANDS].reverse().find((b) => score >= b.min) ?? SCORE_BANDS[0]
}

export function tierScore(tier: TierId): number {
  return TIERS[tier].score
}

export interface Zone {
  from: number
  to: number
  name: string
  note: string
}

export const ZONES: Zone[] = [
  { from: 0, to: 200, name: 'THE SUNLIGHT ZONE', note: 'light still reaches' },
  { from: 200, to: 1000, name: 'THE TWILIGHT ZONE', note: 'the last of the light' },
  { from: 1000, to: 4000, name: 'THE MIDNIGHT ZONE', note: 'utterly black' },
  { from: 4000, to: 6000, name: 'THE ABYSSAL ZONE', note: 'near freezing, near silent' },
  { from: 6000, to: 7000, name: 'THE HADAL ZONE', note: 'named for Hades. fitting.' },
]

export function zoneFor(metres: number): Zone {
  return ZONES.find((z) => metres < z.to) ?? ZONES[ZONES.length - 1]
}

export interface Landmark {
  depth: number
  label: string
}

export const LANDMARKS: Landmark[] = [
  { depth: 332, label: 'deepest scuba dive ever — 332m' },
  { depth: 535, label: 'emperor penguins dive this deep' },
  { depth: 700, label: 'sperm whales hunt below here' },
  { depth: 1200, label: 'anglerfish territory' },
  { depth: 2000, label: 'sperm whales duel giant squid here' },
  { depth: 2400, label: 'colossal squid eyes: football-sized' },
  { depth: 3000, label: 'the water is 2°C and utterly black' },
  { depth: 3800, label: 'the Titanic rests here — 3,800m' },
  { depth: 4800, label: 'cusk eels patrol the plain' },
  { depth: 5500, label: 'deeper than most submarines survive' },
  { depth: 6600, label: 'the trench wall goes vertical' },
]
