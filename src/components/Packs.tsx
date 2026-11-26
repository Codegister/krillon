import { PACKS } from '../lib/dive'
import type { Progress } from '../lib/storage'
import Scene from './Scene'

interface Props {
  progress: Progress
  onPlay: (packId: string) => void
  onHome: () => void
}

export default function Packs({ progress, onPlay, onHome }: Props) {
  return (
    <div className="stage page">
      <Scene mode="under" depth={0.3} />

      <header className="page-head">
        <button className="icon-btn" onClick={onHome} aria-label="Back to hub">
          ◀
        </button>
        <span className="kicker">THEMED PACKS</span>
        <span className="head-spacer" />
      </header>

      <main className="page-body">
        <p className="kicker">EVERY PACK, UNLOCKED</p>
        <h1 className="page-title">Pick a current.</h1>
        <p className="page-lede">
          Seven prompts from one corner of the ocean. The original sells these. Here they are part of the dive.
        </p>

        <div className="pack-grid">
          {PACKS.map((pack) => (
            <button key={pack.id} className="pack-card" onClick={() => onPlay(pack.id)}>
              <span className="pack-name">{pack.name}</span>
              <span className="pack-blurb">{pack.blurb}</span>
              <span className="pack-meta">
                {pack.promptIds.length} prompts · 7 per dive
              </span>
              <span className="pack-go">DIVE ▼</span>
            </button>
          ))}
        </div>

        <p className="fineprint">
          {progress.packRuns > 0
            ? `${progress.packRuns} pack dives so far · best ${progress.packBest}/700 · packs never touch your daily streak.`
            : 'pack dives never touch your daily streak.'}
        </p>
      </main>
    </div>
  )
}
