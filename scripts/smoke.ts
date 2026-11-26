/**
 * Focused checks for the parts that are easy to get subtly wrong:
 * answer matching, gem reachability, and deterministic daily selection.
 * Run: npx esbuild scripts/smoke.ts --bundle --platform=node --format=cjs --outfile=/tmp/smoke.cjs && node /tmp/smoke.cjs
 */
import { buildIndex, judge, normalize } from '../src/lib/answers'
import { PROMPTS } from '../src/data/prompts'
import { dailyDive, dayNumberFor, endlessDive } from '../src/lib/dive'

let fails = 0
function check(name: string, condition: boolean, extra?: unknown) {
  if (condition) {
    console.log('ok   ', name)
  } else {
    fails++
    console.error('FAIL ', name, extra ?? '')
  }
}

const hot = PROMPTS.find((p) => p.id === 'hot-drink')!
const hotIndex = buildIndex(hot)
const coffee = judge(hotIndex, 'coffee')
check('coffee → plankton', coffee.kind === 'hit' && coffee.tier === 'plankton', coffee)
check('case-insensitive', judge(hotIndex, 'COFFEE').kind === 'hit')
check('plural counts', judge(hotIndex, 'coffees').kind === 'hit')
check('alias counts', judge(hotIndex, 'java').kind === 'hit')
const corrected = judge(hotIndex, 'cofee')
check(
  'misspelling autocorrects into the answer',
  corrected.kind === 'hit' && corrected.corrected && corrected.display === 'coffee',
  corrected,
)
check('autocorrect keeps the answer\'s tier', corrected.kind === 'hit' && corrected.tier === 'plankton')
const swapped = judge(hotIndex, 'cofefe')
check(
  'a swapped pair counts as one typo',
  swapped.kind === 'hit' && swapped.corrected && swapped.display === 'coffee',
  swapped,
)
const longTypo = judge(hotIndex, 'lapsng souchng')
check(
  'two edits are forgiven on a long answer',
  longTypo.kind === 'hit' && longTypo.corrected && longTypo.display === 'lapsang souchong',
  longTypo,
)
const exact = judge(hotIndex, 'coffee')
check('exact answers are not marked corrected', exact.kind === 'hit' && !exact.corrected)
check('nonsense misses', judge(hotIndex, 'zzqqxx').kind === 'miss')
check('short junk misses', judge(hotIndex, 'zq').kind === 'miss')
const gem = judge(hotIndex, 'butter tea')
check('gem scores pearl', gem.kind === 'hit' && gem.tier === 'pearl', gem)

const lang = PROMPTS.find((p) => p.id === 'programming-language')!
const langIndex = buildIndex(lang)
const c = judge(langIndex, 'c')
const cpp = judge(langIndex, 'c++')
check('c stays c', c.kind === 'hit' && c.tier === 'plankton', c)
check('c++ stays c++', cpp.kind === 'hit', cpp)
check('c# normalises distinctly', normalize('C#') === 'c#')
const malbolge = judge(langIndex, 'malbolge')
check('malbolge is the gem', malbolge.kind === 'hit' && malbolge.tier === 'pearl', malbolge)

const today = dailyDive('2026-11-26')
const again = dailyDive('2026-11-26')
const tomorrow = dailyDive('2026-11-27')
check('seven prompts', today.prompts.length === 7)
check('no repeated prompt', new Set(today.prompts.map((p) => p.id)).size === 7)
check('same date, same dive', today.prompts.map((p) => p.id).join() === again.prompts.map((p) => p.id).join())
check('next date, different dive', today.prompts.map((p) => p.id).join() !== tomorrow.prompts.map((p) => p.id).join())
check('day #1 is the epoch', dayNumberFor('2026-08-01') === 1)
check('endless draws seven', endlessDive(1, 'abc').prompts.length === 7)

console.log(fails === 0 ? '\nall smoke checks passed' : `\n${fails} failures`)
if (fails > 0) throw new Error('smoke checks failed')
