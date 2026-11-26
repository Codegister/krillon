import { EPOCH, dayNumberFor, prettyDate, shiftDate } from '../lib/dive'
import type { Progress } from '../lib/storage'
import { MAX_DAY_SCORE, TIERS } from '../lib/tiers'

interface Props {
  progress: Progress
  today: string
  onPlay: (date: string) => void
  onHome: () => void
}

export default function Archive({ progress, today, onPlay, onHome }: Props) {
  const days: string[] = []
  for (let d = today; d >= EPOCH; d = shiftDate(d, -1)) {
    days.push(d)
    if (days.length >= 400) break
  }

  return (
    <div className="archive-shell">
      <header className="topbar">
        <button className="wordmark" onClick={onHome}>
          FATHOM
        </button>
        <nav className="topnav">
          <button className="link" onClick={onHome}>
            today's dive ↓
          </button>
        </nav>
      </header>

      <main className="archive">
        <p className="label accent">the logbook</p>
        <h1 className="display">Every dive, still open.</h1>
        <p className="lede">
          Nothing is gated. Pick any day that has aired and take it again. Archive runs are practice: they never
          change a daily score and never touch your streak.
        </p>

        <ul className="log">
          {days.map((date) => {
            const daily = progress.daily[date]
            const practice = progress.archive[date]
            // A recorded daily always wins; a practice score is shown only when the
            // day itself was never dived, and is marked so it cannot be mistaken for one.
            const shown = daily ?? practice
            const isPractice = !daily && !!practice
            const isToday = date === today
            return (
              <li key={date} className={isToday ? 'today' : ''}>
                <span className="log-date">{prettyDate(date)}</span>
                <span className="log-day">{isToday ? 'today' : `#${dayNumberFor(date)}`}</span>
                <span className="log-grid" aria-hidden="true">
                  {shown
                    ? shown.results.map((r, i) => <i key={i}>{r.tier ? TIERS[r.tier].emoji : '⬛'}</i>)
                    : Array.from({ length: 7 }, (_, i) => <i key={i} className="empty" />)}
                </span>
                <span className="log-score">
                  {shown ? `${shown.score}/${MAX_DAY_SCORE}` : '—'}
                  {isPractice && <em title="practice run — not your daily score">practice</em>}
                </span>
                <button className="btn tiny" onClick={() => onPlay(date)}>
                  DIVE ▼
                </button>
              </li>
            )
          })}
        </ul>
      </main>
    </div>
  )
}
