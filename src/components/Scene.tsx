import type { CSSProperties } from 'react'

function Cloud({ className = '' }: { className?: string }) {
  return (
    <svg className={`scene-cloud ${className}`} viewBox="0 0 48 20" shapeRendering="crispEdges" aria-hidden="true">
      <g fill="currentColor">
        <rect x="4" y="11" width="40" height="7" />
        <rect x="9" y="7" width="26" height="6" />
        <rect x="16" y="3" width="15" height="6" />
        <rect x="2" y="14" width="44" height="5" />
      </g>
    </svg>
  )
}

function Boat({ className = '' }: { className?: string }) {
  return (
    <svg className={`scene-boat ${className}`} viewBox="0 0 40 26" shapeRendering="crispEdges" aria-hidden="true">
      <g fill="currentColor">
        <rect x="7" y="18" width="26" height="3" />
        <rect x="10" y="21" width="20" height="2" />
        <rect x="12" y="15" width="16" height="3" />
        <rect x="19" y="2" width="2" height="13" />
        <rect x="21" y="3" width="9" height="2" />
        <rect x="21" y="5" width="6" height="7" />
        <rect x="15" y="9" width="4" height="2" />
      </g>
    </svg>
  )
}

function Fish({ className = '' }: { className?: string }) {
  return (
    <svg className={`scene-fish ${className}`} viewBox="0 0 24 12" shapeRendering="crispEdges" aria-hidden="true">
      <g fill="currentColor">
        <rect x="4" y="4" width="14" height="4" />
        <rect x="7" y="2" width="8" height="8" />
        <rect x="18" y="4" width="3" height="4" />
        <rect x="17" y="2" width="2" height="2" />
        <rect x="17" y="8" width="2" height="2" />
      </g>
    </svg>
  )
}

function Coral({ className = '' }: { className?: string }) {
  return (
    <svg className={`scene-coral ${className}`} viewBox="0 0 44 64" shapeRendering="crispEdges" aria-hidden="true">
      <g fill="currentColor">
        <rect x="20" y="26" width="4" height="38" />
        <rect x="16" y="18" width="4" height="16" />
        <rect x="12" y="10" width="4" height="14" />
        <rect x="8" y="6" width="4" height="10" />
        <rect x="24" y="22" width="4" height="14" />
        <rect x="28" y="14" width="4" height="14" />
        <rect x="32" y="10" width="4" height="10" />
        <rect x="10" y="40" width="4" height="12" />
        <rect x="28" y="38" width="4" height="14" />
      </g>
    </svg>
  )
}

export default function Scene({ mode, depth = 0 }: { mode: 'surface' | 'under'; depth?: number }) {
  return (
    <div
      className={`scene scene-${mode}`}
      style={{ '--depth': Math.max(0, Math.min(1, depth)) } as CSSProperties}
      aria-hidden="true"
    >
      {mode === 'surface' ? (
        <>
          <div className="scene-sky" />
          <div className="scene-sun" />
          <Cloud className="c1" />
          <Cloud className="c2" />
          <Cloud className="c3" />
          <div className="scene-horizon" />
          <div className="scene-sea" />
          <Boat className="boat" />
        </>
      ) : (
        <>
          <div className="scene-water" />
          <div className="scene-rays" />
        </>
      )}

      <div className="scene-bubbles">
        {Array.from({ length: 10 }, (_, i) => (
          <i key={i} style={{ left: `${8 + ((i * 37) % 84)}%`, animationDelay: `${(i * 1.7).toFixed(1)}s`, animationDuration: `${14 + (i % 5) * 4}s` }} />
        ))}
      </div>

      <Fish className="f1" />
      <Fish className="f2" />
      <Fish className="f3" />
      <Fish className="f4" />
      <Coral className="coral-l" />
      <Coral className="coral-r" />
      {mode === 'under' && <div className="scene-dark" />}
    </div>
  )
}
