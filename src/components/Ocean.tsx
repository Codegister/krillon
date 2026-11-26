import { useMemo } from 'react'

/** Marine snow: a deterministic field of drifting motes, no images, no JS animation loop. */
export default function Ocean() {
  const motes = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => {
        const seed = (i * 9301 + 49297) % 233280
        const r = seed / 233280
        return {
          left: `${(r * 100).toFixed(2)}%`,
          top: `${((r * 7919) % 100).toFixed(2)}%`,
          size: `${(1 + ((i * 13) % 5) * 0.6).toFixed(1)}px`,
          delay: `${(r * 18).toFixed(2)}s`,
          duration: `${(14 + ((i * 7) % 16)).toFixed(1)}s`,
          opacity: 0.18 + ((i * 11) % 60) / 200,
        }
      }),
    [],
  )

  return (
    <div className="ocean" aria-hidden="true">
      <div className="ocean-light" />
      <div className="ocean-grain" />
      {motes.map((m, i) => (
        <span
          key={i}
          className="mote"
          style={{
            left: m.left,
            top: m.top,
            width: m.size,
            height: m.size,
            opacity: m.opacity,
            animationDelay: m.delay,
            animationDuration: m.duration,
          }}
        />
      ))}
    </div>
  )
}
