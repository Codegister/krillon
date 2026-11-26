import { LANDMARKS, MAX_DAY_SCORE, METRES_PER_POINT, ZONES, zoneFor } from '../lib/tiers'

interface Props {
  score: number
  /** show landmark labels, used on the home screen */
  detailed?: boolean
}

export default function DepthGauge({ score, detailed = false }: Props) {
  const metres = Math.min(score * METRES_PER_POINT, MAX_DAY_SCORE * METRES_PER_POINT)
  const max = MAX_DAY_SCORE * METRES_PER_POINT
  const pct = (metres / max) * 100
  const zone = zoneFor(metres)

  // The first few hundred metres are a hair's width on a 7,000 m scale, so labels
  // there would sit on top of each other. Keep only those with room to breathe.
  const ticks: typeof LANDMARKS = []
  let lastPct = Number.NEGATIVE_INFINITY
  for (const landmark of LANDMARKS) {
    const pct = (landmark.depth / max) * 100
    if (pct - lastPct < 2.6) continue
    ticks.push(landmark)
    lastPct = pct
  }

  return (
    <aside className="gauge" aria-label="Depth gauge">
      <div className="gauge-head">
        <span className="label">depth</span>
        <span className="gauge-readout">
          {metres.toLocaleString()}
          <i>m</i>
        </span>
      </div>

      <div className="gauge-track">
        <div className="gauge-fill" style={{ height: `${pct}%` }} />
        {ZONES.map((z) => (
          <div
            key={z.name}
            className="gauge-zone"
            title={z.name}
            style={{ top: `${(z.from / max) * 100}%`, height: `${((z.to - z.from) / max) * 100}%` }}
          />
        ))}

        {detailed &&
          ticks.map((l) => (
            <div key={l.depth} className="gauge-tick" style={{ top: `${(l.depth / max) * 100}%` }}>
              <span className="gauge-tick-line" />
              <span className="gauge-tick-label">{l.label}</span>
            </div>
          ))}

        <div className="gauge-marker" style={{ top: `${pct}%` }}>
          <span className="gauge-marker-dot" />
        </div>
      </div>

      <div className="gauge-foot">
        <span className="label">trench</span>
        <span className="label">{max.toLocaleString()}m</span>
      </div>
      <p className="gauge-zone-now">{zone.name}</p>
    </aside>
  )
}
