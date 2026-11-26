import type { Dive } from '../lib/dive'
import { dailyDive, prettyDate } from '../lib/dive'
import type { Progress } from '../lib/storage'
import { MAX_DAY_SCORE, METRES_PER_POINT, ROUNDS_PER_DAY, SCORE_BANDS, TIERS, TIER_ORDER, bandFor } from '../lib/tiers'
import DepthGauge from './DepthGauge'

interface Props {
  progress: Progress
  today: string
  onBegin: (dive: Dive) => void
  onEndless: () => void
  onArchive: () => void
}

export default function Home({ progress, today, onBegin, onEndless, onArchive }: Props) {
  const dive = dailyDive(today)
  const record = progress.daily[today]
  const band = record ? bandFor(record.score) : null

  return (
    <div className="home-shell">
      <header className="topbar">
        <span className="wordmark">FATHOM</span>
        <nav className="topnav">
          <button className="link" onClick={onArchive}>
            archive ⟲
          </button>
          <a className="link" href="#how">
            how to play
          </a>
          <span className="badge">no ads · no paywalls · no account</span>
        </nav>
      </header>

      <main className="home">
        <section className="hero">
          <p className="label accent">the daily dive · dive #{dive.dayNumber}</p>
          <h1 className="display xl">
            one in a
            <br />
            fathom.
          </h1>
          <p className="lede wide">
            Seven prompts, twenty-five seconds each, and the same prompts for everyone. The obvious answer is
            safe and nearly worthless. The rare one takes you down.
          </p>

          {record && band ? (
            <div className="today-card">
              <div className="today-head">
                <span className="label">today's dive · complete</span>
                <span className="label dim">{prettyDate(today)}</span>
              </div>
              <div className="today-score">
                <span className="final-number">{record.score}</span>
                <span className="final-of">/ {MAX_DAY_SCORE}</span>
                <span className="today-depth">{(record.score * METRES_PER_POINT).toLocaleString()}m</span>
              </div>
              <p className={`final-band tier-${band.tier}`}>{band.verdict}</p>
              <div className="grid-share" aria-hidden="true">
                {record.results.map((r, i) => (
                  <span key={i}>{r.tier ? TIERS[r.tier].emoji : '⬛'}</span>
                ))}
              </div>
              <div className="row-actions">
                <button className="btn primary" onClick={onEndless}>
                  ∞ DIVE AGAIN
                </button>
                <button className="btn" onClick={onArchive}>
                  ⟲ ARCHIVE
                </button>
              </div>
              <p className="fineprint">a new daily dive lands at local midnight. the endless dive never closes.</p>
            </div>
          ) : (
            <div className="start-row">
              <button className="btn primary big" onClick={() => onBegin(dive)}>
                ▼ BEGIN DESCENT ▼
              </button>
              <button className="btn ghost" onClick={onEndless}>
                ∞ ENDLESS DIVE
              </button>
            </div>
          )}

          <div className="stat-row">
            <div className="stat">
              <span className="stat-value">{progress.streak}</span>
              <span className="label">day streak</span>
            </div>
            <div className="stat">
              <span className="stat-value">{Object.keys(progress.daily).length}</span>
              <span className="label">dives logged</span>
            </div>
            <div className="stat">
              <span className="stat-value">{progress.endlessBest}</span>
              <span className="label">best endless</span>
            </div>
          </div>
        </section>

        <section className="how" id="how">
          <div className="how-col">
            <p className="label accent">the rules</p>
            <ul className="rules big">
              <li>
                <b>{ROUNDS_PER_DAY} prompts</b> a day. Same for everyone.
              </li>
              <li>
                <b>25 seconds</b> to name one thing.
              </li>
              <li>
                <b>Rare answers score big.</b> Obvious ones float.
              </li>
              <li>
                The pick that feels clever? <i>The school thought of it too.</i>
              </li>
              <li>
                Every point sinks you <b>10 metres</b>. <b>700</b> is the trench.
              </li>
              <li>Nothing here is locked. No ads, no $5 dive, no sign-in.</li>
            </ul>
          </div>

          <div className="how-col">
            <p className="label accent">what each answer is worth</p>
            <ul className="tier-list">
              {TIER_ORDER.map((id) => {
                const tier = TIERS[id]
                return (
                  <li key={id} style={{ color: tier.color }}>
                    <span className="tier-emoji">{tier.emoji}</span>
                    <span className="tier-name">{tier.name}</span>
                    <span className="tier-blurb">{tier.blurb}</span>
                    <span className="tier-points">{tier.score}</span>
                  </li>
                )
              })}
            </ul>
            <p className="fineprint">
              the gem is one designated answer per prompt. it is picked for fun, not for maximum obscurity.
            </p>
          </div>
        </section>

        <section className="bands">
          <p className="label accent">where a day can end</p>
          <div className="band-row">
            {SCORE_BANDS.map((b) => (
              <div key={b.tier} className="band" style={{ borderColor: TIERS[b.tier].color }}>
                <span className="band-range" style={{ color: TIERS[b.tier].color }}>
                  {b.range}
                </span>
                <span className="band-name">{TIERS[b.tier].name}</span>
                <span className="band-verdict">{b.verdict}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="modes">
          <button className="mode-card" onClick={() => onBegin(dive)}>
            <span className="label">daily</span>
            <span className="mode-title">the daily dive</span>
            <span className="mode-copy">seven prompts, one descent, same for the whole ocean.</span>
          </button>
          <button className="mode-card" onClick={onEndless}>
            <span className="label">∞</span>
            <span className="mode-title">endless dive</span>
            <span className="mode-copy">the mode the original charges five dollars for. dive as often as you like.</span>
          </button>
          <button className="mode-card" onClick={onArchive}>
            <span className="label">⟲</span>
            <span className="mode-title">archive</span>
            <span className="mode-copy">every dive that ever aired, open forever, no unlock.</span>
          </button>
        </section>
      </main>

      <DepthGauge score={record?.score ?? 0} detailed />

      <footer className="footer">
        <span>FATHOM · a free dive</span>
        <span className="dim">progress is saved in this browser only. nothing is uploaded.</span>
      </footer>
    </div>
  )
}
