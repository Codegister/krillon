import { MAX_DAY_SCORE, METRES_PER_POINT, ZONES } from '../lib/tiers'

const MAX_METRES = MAX_DAY_SCORE * METRES_PER_POINT
const MARKS = [0, 1000, 2000, 3000, 4000, 5000, 6000, 7000]

export default function DepthRail({ score = 0 }: { score?: number }) {
  const metres = Math.min(Math.max(score, 0) * METRES_PER_POINT, MAX_METRES)
  const pct = (metres / MAX_METRES) * 100

  return (
    <aside className="rail" aria-hidden="true">
      <div className="rail-track">
        {MARKS.map((mark) => (
          <div key={mark} className="rail-mark" style={{ top: `${(mark / MAX_METRES) * 100}%` }}>
            <i />
            <span>{mark === 0 ? '0m' : `-${mark.toLocaleString()}m`}</span>
          </div>
        ))}

        {ZONES.filter((z) => z.from >= 1000).map((zone) => (
          <div key={zone.name} className="rail-zone" style={{ top: `${(zone.from / MAX_METRES) * 100}%` }}>
            {zone.name.replace('THE ', '')}
          </div>
        ))}

        <div className="rail-you" style={{ top: `${pct}%` }}>
          <b>YOU</b>
          <i />
        </div>
      </div>
    </aside>
  )
}
