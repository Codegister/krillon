/** Tiny square-wave sound kit, in the spirit of a cabinet game. */

type Sound = 'click' | 'hit' | 'miss' | 'pop' | 'pass' | 'win'

const NOTES: Record<Sound, [number, number][]> = {
  click: [[520, 0.04]],
  hit: [
    [740, 0.05],
    [1100, 0.07],
  ],
  miss: [[180, 0.09]],
  pop: [
    [140, 0.06],
    [90, 0.12],
  ],
  pass: [[420, 0.05]],
  win: [
    [660, 0.08],
    [880, 0.08],
    [1320, 0.14],
  ],
}

let ctx: AudioContext | null = null

function context(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    try {
      ctx = new AudioContext()
    } catch {
      return null
    }
  }
  return ctx
}

export function playSound(kind: Sound, muted: boolean): void {
  if (muted) return
  const audio = context()
  if (!audio) return
  try {
    if (audio.state === 'suspended') void audio.resume()
    let at = audio.currentTime
    for (const [freq, dur] of NOTES[kind]) {
      const osc = audio.createOscillator()
      const gain = audio.createGain()
      osc.type = 'square'
      osc.frequency.setValueAtTime(freq, at)
      gain.gain.setValueAtTime(0.0001, at)
      gain.gain.exponentialRampToValueAtTime(0.06, at + 0.01)
      gain.gain.exponentialRampToValueAtTime(0.0001, at + dur)
      osc.connect(gain)
      gain.connect(audio.destination)
      osc.start(at)
      osc.stop(at + dur + 0.02)
      at += dur
    }
  } catch {
    /* audio blocked — the game stays silent */
  }
}
