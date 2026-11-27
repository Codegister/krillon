/**
 * Integrity check for the answer bank: unique prompt ids and texts, no answer
 * listed in two tiers, no empty tiers, exactly one reachable gem per prompt.
 * Run: npx esbuild src/lib/validate-bank.ts --bundle --platform=node --format=cjs --outfile=/tmp/vb.cjs && node /tmp/vb.cjs
 */
import { PROMPTS } from '../data/prompts'
import { TIER_ORDER } from './tiers'
import { buildIndex, normalize } from './answers'

const DEEP_TIERS = ['schooler', 'rare', 'deepcut'] as const
const problems: string[] = []
const seenIds = new Set<string>()
const seenTexts = new Set<string>()

for (const prompt of PROMPTS) {
  if (seenIds.has(prompt.id)) problems.push(`duplicate prompt id: ${prompt.id}`)
  seenIds.add(prompt.id)
  const textKey = normalize(prompt.text)
  if (seenTexts.has(textKey)) problems.push(`duplicate prompt text: ${prompt.id} "${prompt.text}"`)
  seenTexts.add(textKey)

  // A key may repeat across aliases of the same answer ("glühwein" | "gluhwein");
  // only a key claimed by two different tiers is a real conflict.
  const owner = new Map<string, { tier: string; display: string }>()
  for (const tier of TIER_ORDER) {
    const list = prompt.answers[tier] ?? []
    if (list.length === 0) problems.push(`empty tier: ${prompt.id}/${tier}`)
    for (const raw of list) {
      const aliases = raw.split('|')
      const display = aliases[0].trim()
      if (raw.trim() !== raw || raw.includes('?') || !display) {
        problems.push(`suspicious answer: ${prompt.id}/${tier} "${raw}"`)
      }
      const keys = new Set(aliases.map((alias) => normalize(alias)).filter(Boolean))
      if (keys.size === 0) problems.push(`empty alias: ${prompt.id}/${tier} "${raw}"`)
      for (const key of keys) {
        const previous = owner.get(key)
        if (previous && previous.tier !== tier) {
          problems.push(`answer in two tiers: ${prompt.id} "${key}" (${previous.tier}/${previous.display}, ${tier}/${display})`)
        } else if (previous) {
          problems.push(`duplicate answer: ${prompt.id} "${key}" (${previous.display}, ${display})`)
        } else {
          owner.set(key, { tier, display })
        }
      }
    }
  }

  // Category deep cuts are extra accepted answers, not hand-written tiers.
  // They must not steal a listed answer's key or appear in two tiers.
  for (const tier of DEEP_TIERS) {
    for (const raw of prompt.deep?.[tier] ?? []) {
      if (raw.trim() !== raw || !raw.trim()) {
        problems.push(`suspicious deep cut: ${prompt.id}/${tier} "${raw}"`)
      }
      const key = normalize(raw)
      if (!key) {
        problems.push(`empty deep cut: ${prompt.id}/${tier} "${raw}"`)
        continue
      }
      const previous = owner.get(key)
      if (previous) {
        problems.push(
          `deep cut collides with listed answer: ${prompt.id} "${key}" (${previous.tier}/${previous.display}, ${tier}/${raw})`,
        )
      } else {
        owner.set(key, { tier, display: raw })
      }
    }
  }

  const gems = prompt.answers.pearl ?? []
  if (gems.length !== 1) problems.push(`expected exactly one gem: ${prompt.id} has ${gems.length}`)
  else {
    const gemKey = normalize(gems[0].split('|')[0])
    const hit = buildIndex(prompt).keys.get(gemKey)
    if (!hit || hit.tier !== 'pearl') {
      problems.push(`gem unreachable: ${prompt.id} "${gemKey}" resolved to ${hit?.tier ?? 'nothing'}`)
    }
  }
}

const totalAnswers = PROMPTS.reduce(
  (sum, p) => sum + TIER_ORDER.reduce((n, t) => n + (p.answers[t]?.length ?? 0), 0),
  0,
)
const totalDeep = PROMPTS.reduce(
  (sum, p) => sum + DEEP_TIERS.reduce((n, t) => n + (p.deep?.[t]?.length ?? 0), 0),
  0,
)

console.log(
  `${PROMPTS.length} prompts · ${totalAnswers} listed · ${totalDeep} deep cuts · ${problems.length} problems`,
)
if (problems.length) {
  for (const problem of problems) console.error('  ✗', problem)
  throw new Error(`${problems.length} answer bank problems`)
}
