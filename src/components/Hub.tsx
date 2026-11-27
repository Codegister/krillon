import { useEffect, useState, type ReactNode } from 'react'
import type { Dive } from '../lib/dive'
import { dailyDive } from '../lib/dive'
import { BUDDY_UNLOCKS, bestDive, type BuddyId, type Progress } from '../lib/storage'
import {
  MAX_DAY_SCORE,
  METRES_PER_POINT,
  ROUNDS_PER_DAY,
  SCORE_BANDS,
  TIERS,
  TIER_ORDER,
  bandFor,
} from '../lib/tiers'
import Buddy, { BUDDIES } from './Buddy'
import DepthRail from './DepthRail'
import Scene from './Scene'

interface Props {
  progress: Progress
  today: string
  onBegin: (dive: Dive) => void
  onEndless: () => void
  onArchive: () => void
  onPacks: () => void
  onParty: () => void
  onSound: () => void
  onBuddy: (id: BuddyId) => void
}

const QUIPS = ['blub!', 'the deep is patient.', 'rarer is better.', 'seven prompts. go.', 'mind the pressure.']

function Overlay({
  title,
  onClose,
  children,
  wide = false,
}: {
  title: string
  onClose: () => void
  children: ReactNode
  wide?: boolean
}) {
  return (
    <div className="overlay" onClick={onClose} role="presentation">
      <div
        className={`panel ${wide ? 'panel-wide' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="panel-head">
          <span className="kicker">{title}</span>
          <button className="close-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        <div className="panel-body">{children}</div>
      </div>
    </div>
  )
}

function SpeakerIcon({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 18 18" width="19" height="19" shapeRendering="crispEdges" aria-hidden="true">
      <g fill="currentColor">
        <rect x="2" y="7" width="3" height="4" />
        <rect x="5" y="5" width="2" height="8" />
        <rect x="7" y="3" width="2" height="12" />
      </g>
      {on ? (
        <g fill="currentColor">
          <rect x="12" y="6" width="1" height="6" />
          <rect x="14" y="4" width="1" height="10" />
        </g>
      ) : (
        <g fill="currentColor">
          <rect x="11" y="8" width="5" height="2" />
          <rect x="12" y="6" width="1" height="1" />
          <rect x="14" y="11" width="1" height="1" />
        </g>
      )}
    </svg>
  )
}

export default function Hub({ progress, today, onBegin, onEndless, onArchive, onPacks, onParty, onSound, onBuddy }: Props) {
  const dive = dailyDive(today)
  const record = progress.daily[today]
  const band = record ? bandFor(record.score) : null
  const [menu, setMenu] = useState(false)
  const [wardrobe, setWardrobe] = useState(false)
  const [howto, setHowto] = useState(false)
  const [quip, setQuip] = useState('blub!')
  const [quipKey, setQuipKey] = useState(0)

  const anyOverlay = menu || wardrobe || howto
  useEffect(() => {
    if (!anyOverlay) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMenu(false)
      setWardrobe(false)
      setHowto(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [anyOverlay])

  const closeAll = () => {
    setMenu(false)
    setWardrobe(false)
    setHowto(false)
  }

  const startDaily = () => {
    closeAll()
    onBegin(dive)
  }

  const go = (fn: () => void) => () => {
    closeAll()
    fn()
  }

  const poke = () => {
    setQuip(QUIPS[Math.floor(Math.random() * QUIPS.length)])
    setQuipKey((k) => k + 1)
  }

  return (
    <div className="stage hub">
      <Scene mode="surface" />

      <button className="icon-btn menu-btn" onClick={() => setMenu(true)} aria-label="Open menu">
        <span className="burger" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>

      <button className="icon-btn sound-btn" onClick={onSound} aria-label={progress.sound ? 'Turn sound off' : 'Turn sound on'}>
        <SpeakerIcon on={progress.sound} />
      </button>

      <main className="hub-inner">
        <div className="hub-brand">
          <h1 className="hub-logo">FATHOM</h1>
          <p className="kicker hub-kicker">THE DAILY DIVE</p>
          <p className="hub-tag">
            {ROUNDS_PER_DAY} prompts · 25 seconds each · rarer answers sink deeper
          </p>
        </div>

        <div className="hub-stack">
          {record && band && (
            <div className="today-strip">
              <span className="today-strip-label">TODAY</span>
              <b>
                {record.score}/{MAX_DAY_SCORE}
              </b>
              <span className={`today-strip-band tier-${band.tier}`}>{band.verdict}</span>
              <span className="today-strip-depth">{(record.score * METRES_PER_POINT).toLocaleString()}m</span>
            </div>
          )}

          <button className="party-banner" onClick={onParty}>
            <span className="party-flag">LOCAL ROOM · PASS &amp; PLAY</span>
            <span className="party-row">
              <Buddy id="puffer" size={34} />
              <span className="party-name">PUFFER PARTY</span>
              <span className="party-meta">
                2–6 PLAYERS
                {progress.partyGames > 0 ? ` · ${progress.partyGames} PLAYED` : ''}
              </span>
            </span>
          </button>

          <button className="descent-btn" onClick={record ? onEndless : startDaily}>
            {record ? '∞ DIVE AGAIN' : '▼ BEGIN DESCENT ▼'}
          </button>

          <p className="dive-no">
            DIVE #{dive.dayNumber}
            {record ? ' · COMPLETE' : ''}
            {progress.streak > 1 ? ` · ${progress.streak}-DAY STREAK` : ''}
          </p>

          <nav className="hub-links">
            <button onClick={onArchive}>ARCHIVE ⟲</button>
            <button onClick={onPacks}>THEMED PACKS</button>
            <button onClick={onEndless}>UNLIMITED ∞</button>
          </nav>
        </div>
      </main>

      <DepthRail score={record?.score ?? 0} />

      <button className="buddy-btn" onClick={() => setWardrobe(true)} aria-label="Open wardrobe">
        <span className="buddy-say" key={quipKey} onClick={(e) => { e.stopPropagation(); poke() }}>
          {quip}
        </span>
        <Buddy id={progress.buddy} size={64} className="bob" />
      </button>

      <button className="howto-toggle" onClick={() => setHowto(true)}>
        ▸ HOW TO PLAY
      </button>

      <p className="hub-foot">PROGRESS SAVED IN THIS BROWSER · NOTHING UPLOADED</p>

      {menu && (
        <Overlay title="MENU" onClose={() => setMenu(false)}>
          <nav className="menu-nav">
            <button onClick={record ? go(onEndless) : startDaily}>{record ? '∞ DIVE AGAIN' : '▶ THE DAILY DIVE'}</button>
            <button onClick={go(onParty)}>PUFFER PARTY</button>
            <button onClick={go(onPacks)}>THEMED PACKS</button>
            <button onClick={go(onArchive)}>ARCHIVE</button>
            <button onClick={() => { setMenu(false); setWardrobe(true) }}>WARDROBE</button>
            <button onClick={() => { setMenu(false); setHowto(true) }}>HOW TO PLAY</button>
            <button onClick={onSound}>{progress.sound ? 'SOUND · ON' : 'SOUND · OFF'}</button>
          </nav>
          <div className="menu-stats">
            <div>
              <b>{progress.streak}</b>
              <span>day streak</span>
            </div>
            <div>
              <b>{Object.keys(progress.daily).length}</b>
              <span>dives logged</span>
            </div>
            <div>
              <b>{Math.max(bestDive(progress), progress.packBest)}</b>
              <span>best dive</span>
            </div>
          </div>
          <p className="fineprint">no ads, no unlock, no account. every mode is free.</p>
        </Overlay>
      )}

      {wardrobe && (
        <Overlay title="WARDROBE" onClose={() => setWardrobe(false)} wide>
          <p className="fineprint wardrobe-note">
            your buddy rides along on every dive. longer streaks unlock the deeper ones.
          </p>
          <div className="wardrobe-grid">
            {(Object.keys(BUDDIES) as BuddyId[]).map((id) => {
              const need = BUDDY_UNLOCKS[id]
              const locked = progress.streak < need
              const active = progress.buddy === id
              return (
                <button
                  key={id}
                  className={`buddy-card ${active ? 'active' : ''}`}
                  disabled={locked}
                  onClick={() => onBuddy(id)}
                >
                  <Buddy id={id} size={62} />
                  <span className="buddy-card-name">{BUDDIES[id].name}</span>
                  <span className="buddy-card-note">
                    {locked ? `locked · ${need}-day streak` : active ? 'wearing it' : BUDDIES[id].blurb}
                  </span>
                </button>
              )
            })}
          </div>
          <p className="fineprint">
            current streak: {progress.streak} {progress.streak === 1 ? 'day' : 'days'}
          </p>
        </Overlay>
      )}

      {howto && (
        <Overlay title="HOW TO PLAY" onClose={() => setHowto(false)} wide>
          <ul className="rules big">
            <li>
              <b>{ROUNDS_PER_DAY} prompts</b> a day. Same for everyone.
            </li>
            <li>
              <b>25 seconds</b> to name one thing. The clock starts after a three-second look.
            </li>
            <li>
              <b>Rare answers score big.</b> Obvious ones float near the surface.
            </li>
            <li>
              The pick that feels clever? <i>The school thought of it too.</i>
            </li>
            <li>
              Every point sinks you <b>10 metres</b>. <b>700</b> is the trench floor.
            </li>
            <li>
              <b>Typos and near-synonyms are caught</b> and written into the box as the answer you meant.
            </li>
            <li>Archive runs are practice. They never touch your daily score or streak.</li>
          </ul>

          <p className="kicker panel-sub">WHAT EACH ANSWER IS WORTH</p>
          <ul className="tier-list">
            {TIER_ORDER.map((id) => (
              <li key={id} style={{ color: TIERS[id].color }}>
                <span className="tier-emoji">{TIERS[id].emoji}</span>
                <span className="tier-name">{TIERS[id].name}</span>
                <span className="tier-blurb">{TIERS[id].blurb}</span>
                <span className="tier-points">{TIERS[id].score}</span>
              </li>
            ))}
          </ul>

          <p className="kicker panel-sub">WHERE A DAY CAN END</p>
          <div className="band-row">
            {SCORE_BANDS.map((b) => (
              <div key={b.tier} className="band" style={{ borderColor: TIERS[b.tier].color }}>
                <span className="band-range" style={{ color: TIERS[b.tier].color }}>
                  {b.range}
                </span>
                <span className="band-name">{TIERS[b.tier].name}</span>
              </div>
            ))}
          </div>
        </Overlay>
      )}
    </div>
  )
}
