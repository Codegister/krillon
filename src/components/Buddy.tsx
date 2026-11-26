import type { BuddyId } from '../lib/storage'

interface Sprite {
  name: string
  blurb: string
  rows: string[]
  palette: Record<string, string>
}

/** 12 x 12 pixel sprites, drawn a square at a time. */
export const BUDDIES: Record<BuddyId, Sprite> = {
  krill: {
    name: 'THE KRILL',
    blurb: 'small, pink, always first to the party',
    palette: { r: '#ff5d8f', w: '#e8f1ff' },
    rows: [
      '..r.....r...',
      '..r.....r...',
      '...rrrrr....',
      '..rrrrrrr...',
      '..rwrrrrrr..',
      '..rrrrrrrrr.',
      '...rrrrrrrr.',
      '....rrrrrrr.',
      '.....rrrrrr.',
      '......rrrr..',
      '.......rrr..',
      '........rr..',
    ],
  },
  puffer: {
    name: 'THE PUFFER',
    blurb: 'inflates under pressure. do not pass it late.',
    palette: { y: '#ffd166', w: '#050a14' },
    rows: [
      '..y..y..y...',
      '.yyyyyyyyy..',
      '.yyyyyyyyyy.',
      'yyyyyyyyyyyy',
      'yyywyyyyyyyy',
      'yyyyyyyyyyyy',
      '.yyyyyyyyyy.',
      '.yyyyyyyyyy.',
      '..yyyyyyyy..',
      '...yyyyyy...',
      '....yyyy....',
      '.....yy.....',
    ],
  },
  squid: {
    name: 'THE SQUID',
    blurb: 'fourteen days of streaks and a lot of ink',
    palette: { p: '#9d7bff', w: '#e8f1ff' },
    rows: [
      '....pppp....',
      '...pppppp...',
      '..pppppppp..',
      '..pwppppwp..',
      '..pppppppp..',
      '..pppppppp..',
      '...pppppp...',
      '..p.pp.pp.p.',
      '..p.pp.pp.p.',
      '.p..p..p..p.',
      '.p..p..p..p.',
      '....p..p....',
    ],
  },
  angler: {
    name: 'THE ANGLER',
    blurb: 'thirty days deep. the light is its own',
    palette: { v: '#bfa7ff', y: '#ffd166', w: '#e8f1ff' },
    rows: [
      '.........y..',
      '........y...',
      '....vvvv....',
      '...vvvvvv...',
      '..vvvvvvvv..',
      '.vwvvvvvvvv.',
      '.vvvvvvvvvv.',
      'vvvvvvvvvvvv',
      '.vvvvvvvvvv.',
      '..vvvvvvvv..',
      '..v..vv..v..',
      '.v...vv...v.',
    ],
  },
}

export default function Buddy({
  id,
  size = 64,
  className = '',
}: {
  id: BuddyId
  size?: number
  className?: string
}) {
  const sprite = BUDDIES[id] ?? BUDDIES.krill
  return (
    <svg
      className={`buddy ${className}`}
      width={size}
      height={size}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {sprite.rows.map((row, y) =>
        [...row].map((cell, x) =>
          cell === '.' ? null : (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={sprite.palette[cell] ?? '#fff'} />
          ),
        ),
      )}
    </svg>
  )
}
