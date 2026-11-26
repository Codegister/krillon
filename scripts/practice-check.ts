/**
 * A practice run must never move a daily record, a streak, or the endless counter.
 * Run: npx esbuild scripts/practice-check.ts --bundle --platform=node --format=cjs --outfile=/tmp/practice.cjs && node /tmp/practice.cjs
 */
import { recordDive, type DiveRecord, type Progress } from '../src/lib/storage'

let fails = 0
function check(name: string, condition: boolean, extra?: unknown) {
  if (condition) console.log('ok   ', name)
  else {
    fails++
    console.error('FAIL ', name, extra ?? '')
  }
}

const result = (score: number) => ({
  promptId: 'p1',
  promptText: 'Name a hot drink',
  raw: 'coffee',
  answer: 'coffee',
  tier: 'plankton' as const,
  score,
  msLeft: 1000,
})

const daily: DiveRecord = {
  key: 'daily:2026-11-26',
  mode: 'daily',
  date: '2026-11-26',
  dayNumber: 118,
  score: 420,
  results: [result(60)],
  finishedAt: 1,
}

const base: Progress = {
  version: 1,
  daily: { '2026-11-26': daily },
  archive: {},
  endlessCount: 3,
  endlessBest: 350,
  streak: 5,
  lastDailyDate: '2026-11-26',
  totalDives: 4,
  pendingEndless: null,
}

const practiceToday: DiveRecord = {
  key: 'archive:2026-11-26',
  mode: 'archive',
  date: '2026-11-26',
  dayNumber: 118,
  score: 700,
  results: [result(100)],
  finishedAt: 2,
}

const after = recordDive(base, practiceToday)

check('daily score untouched', after.daily['2026-11-26'].score === 420, after.daily['2026-11-26'].score)
check('daily results untouched', after.daily['2026-11-26'].results.length === 1)
check('streak untouched', after.streak === 5, after.streak)
check('last daily date untouched', after.lastDailyDate === '2026-11-26', after.lastDailyDate)
check('endless counter untouched', after.endlessCount === 3, after.endlessCount)
check('endless best untouched', after.endlessBest === 350, after.endlessBest)
check('practice stored separately', after.archive['2026-11-26']?.score === 700)
check('no new daily key created', Object.keys(after.daily).length === 1)

// Practising a day that was never dived must not invent a daily record.
const empty: Progress = { ...base, daily: {}, streak: 0, lastDailyDate: null }
const afterEmpty = recordDive(empty, { ...practiceToday, date: '2026-10-30', dayNumber: 91 })
check('practice never creates a daily record', Object.keys(afterEmpty.daily).length === 0)
check('practice never starts a streak', afterEmpty.streak === 0, afterEmpty.streak)

console.log(fails === 0 ? '\nall practice checks passed' : `\n${fails} failures`)
if (fails > 0) throw new Error('practice checks failed')
