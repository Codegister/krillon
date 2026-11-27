/**
 * Focused checks for the parts that are easy to get subtly wrong:
 * answer matching, gem reachability, and deterministic daily selection.
 * Run: npx esbuild scripts/smoke.ts --bundle --platform=node --format=cjs --outfile=/tmp/smoke.cjs && node /tmp/smoke.cjs
 */
import { buildIndex, judge, normalize } from '../src/lib/answers'
import { PROMPTS } from '../src/data/prompts'
import { PACKS, dailyDive, dayNumberFor, endlessDive } from '../src/lib/dive'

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
check(
  'a spelling fix is labelled spelling',
  corrected.kind === 'hit' && corrected.correction === 'spelling',
  corrected,
)
check('autocorrect keeps the answer\'s tier', corrected.kind === 'hit' && corrected.tier === 'plankton')
const caffeine = judge(hotIndex, 'caffeine')
check(
  'a synonym is accepted as a meaning match',
  caffeine.kind === 'hit' &&
    caffeine.corrected &&
    caffeine.correction === 'meaning' &&
    caffeine.display === 'coffee' &&
    caffeine.tier === 'plankton',
  caffeine,
)
const joe = judge(hotIndex, 'joe')
check('short slang synonyms work too', joe.kind === 'hit' && joe.correction === 'meaning' && joe.display === 'coffee', joe)
const cafeine = judge(hotIndex, 'cafeine')
check(
  'a typo of a synonym still becomes a meaning match',
  cafeine.kind === 'hit' && cafeine.correction === 'meaning' && cafeine.display === 'coffee',
  cafeine,
)
check('exact synonyms keep their own tier', judge(hotIndex, 'espresso').kind === 'hit' && !judge(hotIndex, 'espresso').corrected)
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

const mic = PROMPTS.find((p) => p.id === 'microphone-device')!
const micIndex = buildIndex(mic)
const spyPen = judge(micIndex, 'spy pen')
check(
  'the original spy-pen correction is accepted',
  spyPen.kind === 'hit' &&
    spyPen.corrected &&
    spyPen.correction === 'meaning' &&
    spyPen.display === 'smart pen' &&
    spyPen.tier === 'deepcut',
  spyPen,
)
const dictaphone = judge(micIndex, 'dictaphone')
check(
  'a dictaphone is the voice recorder',
  dictaphone.kind === 'hit' && dictaphone.display === 'voice recorder',
  dictaphone,
)
const micTypo = judge(micIndex, 'microphne')
check(
  'a device typo still fixes by spelling',
  micTypo.kind === 'hit' && micTypo.correction === 'spelling' && micTypo.display === 'microphone',
  micTypo,
)

const tree = PROMPTS.find((p) => p.id === 'tree')!
const oakTree = judge(buildIndex(tree), 'oak tree')
check('the long name for a tree works', oakTree.kind === 'hit' && oakTree.display === 'oak', oakTree)

const dinosaur = PROMPTS.find((p) => p.id === 'dinosaur')!
const dinoIndex = buildIndex(dinosaur)
const nigersaurus = judge(dinoIndex, 'nigersaurus')
check('nigersaurus is accepted', nigersaurus.kind === 'hit' && nigersaurus.display === 'nigersaurus', nigersaurus)
const unlistedDino = judge(dinoIndex, 'fluffysaurus')
check(
  'an unlisted but plausible dinosaur genus is accepted',
  unlistedDino.kind === 'hit' && unlistedDino.tier === 'deepcut',
  unlistedDino,
)
check('ordinary junk still misses the dinosaur prompt', judge(dinoIndex, 'zzqqxx').kind === 'miss')

const kitchen = PROMPTS.find((p) => p.id === 'kitchen-drawer')!
const knife = judge(buildIndex(kitchen), 'knife')
check(
  'an irregular plural is understood',
  knife.kind === 'hit' && knife.display === 'knives',
  knife,
)

const sandwich = PROMPTS.find((p) => p.id === 'sandwich')!
const jam = judge(buildIndex(sandwich), 'peanut butter and jam')
check(
  'a different name for the same food is a meaning match',
  jam.kind === 'hit' &&
    jam.corrected &&
    jam.correction === 'meaning' &&
    jam.display === 'peanut butter and jelly' &&
    jam.tier === 'plankton',
  jam,
)

const lang = PROMPTS.find((p) => p.id === 'programming-language')!
const langIndex = buildIndex(lang)
check('synonyms do not leak between prompts', judge(langIndex, 'caffeine').kind === 'miss')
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

check('the bank holds at least 1,000 prompts', PROMPTS.length >= 1000, PROMPTS.length)
check('prompt ids are unique', new Set(PROMPTS.map((p) => p.id)).size === PROMPTS.length)
check(
  'every pack prompt still resolves',
  PACKS.every((pack) => pack.promptIds.every((id) => PROMPTS.some((p) => p.id === id))),
)

const letterC = PROMPTS.find((p) => p.id === 'letter-country-c')!
const letterCIndex = buildIndex(letterC)
check('a C country is accepted for countries starting with C', judge(letterCIndex, 'canada').kind === 'hit')
check('a country outside the letter is not', judge(letterCIndex, 'france').kind === 'miss')

const endsA = PROMPTS.find((p) => p.id === 'ends-country-a')!
const endsAIndex = buildIndex(endsA)
check('an A-ending country is accepted', judge(endsAIndex, 'canada').kind === 'hit')
check('a non-A-ending country is not', judge(endsAIndex, 'france').kind === 'miss')

const tools = PROMPTS.find((p) => p.id === 'tool')!
const toolsIndex = buildIndex(tools)
const spoon = judge(toolsIndex, 'spoon')
check(
  'out-of-the-box spoon counts as a tool',
  spoon.kind === 'hit' && spoon.tier === 'tooclever',
  spoon,
)
const chisel = judge(toolsIndex, 'drove chisel')
check(
  'an unlisted tool from the deep lexicon is a deep cut',
  chisel.kind === 'hit' && chisel.tier === 'deepcut',
  chisel,
)
const hammer = judge(toolsIndex, 'hammer')
check(
  'a curated answer keeps its curated tier over the deep lexicon',
  hammer.kind === 'hit' && hammer.tier === 'plankton',
  hammer,
)
const hotDrink = PROMPTS.find((p) => p.id === 'hot-drink')!
check(
  'deep cuts stay prompt-local',
  judge(buildIndex(hotDrink), 'drove chisel').kind === 'miss',
)

check(
  'a dive mixes base prompts and at most three variants',
  today.prompts.filter((p) => p.sourceId).length <= 3,
  today.prompts.map((p) => p.id),
)
check(
  'a dive never repeats the same source category',
  new Set(today.prompts.map((p) => p.sourceId ?? p.id)).size === today.prompts.length,
)

const animalIndex = buildIndex(PROMPTS.find((p) => p.id === 'animal')!)
check('a big-cat answer counts for the broad animal prompt', judge(animalIndex, 'caracal').kind === 'hit')
check('a mustelid answer counts for the broad animal prompt', judge(animalIndex, 'tayra').kind === 'hit')
const pocketMouse = judge(animalIndex, 'silky pocket mouse')
check(
  'an unlisted animal species is a deep cut',
  pocketMouse.kind === 'hit' && pocketMouse.tier === 'deepcut',
  pocketMouse,
)
const letterAnimalS = PROMPTS.find((p) => p.id === 'letter-animal-s')!
const deepAnimalS = judge(buildIndex(letterAnimalS), 'silky pocket mouse')
check('a deep cut respects a letter variant', deepAnimalS.kind === 'hit', deepAnimalS)
const language = PROMPTS.find((p) => p.id === 'language')!
const yiddish = judge(buildIndex(language), 'yiddish')
check(
  'an unlisted natural language is a deep cut',
  yiddish.kind === 'hit' && yiddish.tier === 'deepcut',
  yiddish,
)
check(
  'child joke answers are not copied into the parent bank',
  !Object.values(PROMPTS.find((p) => p.id === 'animal')!.answers)
    .flat()
    .some((answer) => answer.includes('loan shark')),
)

const fishIndex = buildIndex(PROMPTS.find((p) => p.id === 'fish')!)
check('a shark counts for the broad fish prompt', judge(fishIndex, 'goblin shark').kind === 'hit')

const fruitIndex = buildIndex(PROMPTS.find((p) => p.id === 'fruit')!)
check('a tropical-fruit alias counts for the broad fruit prompt', judge(fruitIndex, 'pitaya').kind === 'hit')

const vegetableIndex = buildIndex(PROMPTS.find((p) => p.id === 'vegetable')!)
check('a leafy-green counts for the broad vegetable prompt', judge(vegetableIndex, 'mizuna').kind === 'hit')

console.log(fails === 0 ? '\nall smoke checks passed' : `\n${fails} failures`)
if (fails > 0) throw new Error('smoke checks failed')
