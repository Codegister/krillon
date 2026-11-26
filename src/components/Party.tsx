import { useEffect, useMemo, useRef, useState } from 'react'
import { buildIndex, judge, normalize } from '../lib/answers'
import type { Prompt } from '../data/types'
import {
  PARTY_HEARTS,
  PARTY_MAX_PLAYERS,
  PARTY_MIN_PLAYERS,
  carry,
  makeSeats,
  nextAlive,
  pickPrompt,
  randomFuse,
  type Handoff,
  type Seat,
} from '../lib/party'
import { playSound } from '../lib/sfx'
import type { Progress } from '../lib/storage'
import Buddy from './Buddy'
import Scene from './Scene'

interface Props {
  progress: Progress
  onHome: () => void
  onGame: (won: boolean) => void
}

type Screen = 'lobby' | 'play' | 'winner'

export default function Party({ progress, onHome, onGame }: Props) {
  const [screen, setScreen] = useState<Screen>('lobby')
  const [names, setNames] = useState<string[]>(['', ''])
  const [seats, setSeats] = useState<Seat[]>([])
  const [turn, setTurn] = useState(0)
  const [prompt, setPrompt] = useState<Prompt>(() => pickPrompt([]))
  const [seen, setSeen] = useState<string[]>([])
  const [used, setUsed] = useState<string[]>([])
  const [handoff, setHandoff] = useState<Handoff | null>(null)
  const [deadline, setDeadline] = useState<number | null>(null)
  const [now, setNow] = useState(() => Date.now())
  const [pop, setPop] = useState<string | null>(null)
  const [winner, setWinner] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [input, setInput] = useState('')
  const [lastPass, setLastPass] = useState<string | null>(null)
  const [round, setRound] = useState(1)

  const inputRef = useRef<HTMLInputElement | null>(null)
  const index = useMemo(() => buildIndex(prompt), [prompt])
  const held = seats[turn]

  useEffect(() => {
    if (!deadline) return
    const id = window.setInterval(() => setNow(Date.now()), 100)
    return () => window.clearInterval(id)
  }, [deadline])

  useEffect(() => {
    if (screen !== 'play' || !deadline || pop) return
    if (now < deadline) return

    // the hidden fuse ran out in someone's hands
    const victim = seats[turn]
    const nextSeats = seats.map((s, i) => (i === turn ? { ...s, hearts: Math.max(0, s.hearts - 1) } : s))
    setSeats(nextSeats)
    setDeadline(null)
    setPop(victim.name)
    playSound('pop', !progress.sound)
  }, [now, deadline, pop, screen, seats, turn, progress.sound])

  useEffect(() => {
    if (screen === 'play' && !handoff) inputRef.current?.focus()
  }, [screen, handoff, turn])

  function startGame() {
    const clean = names.map((n, i) => n.trim() || `PLAYER ${i + 1}`)
    const fresh = makeSeats(clean)
    const first = pickPrompt([])
    setSeats(fresh)
    setTurn(0)
    setPrompt(first)
    setSeen([first.id])
    setUsed([])
    setWinner(null)
    setPop(null)
    setError(null)
    setInput('')
    setLastPass(null)
    setRound(1)
    setScreen('play')
    setDeadline(null)
    setHandoff({ to: 0, remaining: randomFuse() })
  }

  function takePuffer() {
    if (!handoff) return
    setDeadline(Date.now() + handoff.remaining)
    setNow(Date.now())
    setHandoff(null)
    setLastPass(null)
    playSound('click', !progress.sound)
  }

  function declareWinner(nextSeats: Seat[]) {
    const alive = nextSeats.filter((s) => s.hearts > 0)
    const name = alive[0]?.name ?? nextSeats[0]?.name ?? 'NOBODY'
    setWinner(name)
    setScreen('winner')
    setDeadline(null)
    playSound('win', !progress.sound)
    onGame(name === nextSeats[0]?.name)
  }

  function dismissPop() {
    setPop(null)
    const alive = seats.filter((s) => s.hearts > 0)
    if (alive.length <= 1) {
      declareWinner(seats)
      return
    }
    const next = nextAlive(seats, turn)
    const fresh = pickPrompt(seen)
    setPrompt(fresh)
    setSeen((prev) => [...prev, fresh.id])
    setUsed([])
    setInput('')
    setError(null)
    setTurn(next)
    setRound((r) => r + 1)
    setHandoff({ to: next, remaining: randomFuse() })
  }

  function pass(display: string) {
    const left = deadline ? deadline - Date.now() : 0
    const remaining = carry(left)
    const next = nextAlive(seats, turn)
    setUsed((prev) => [...prev, display])
    setInput('')
    setError(null)
    setLastPass(`${held?.name ?? 'SOMEONE'} PASSED IT`)
    playSound('pass', !progress.sound)
    setTurn(next)
    setDeadline(null)
    setHandoff({ to: next, remaining })
  }

  function submit(raw: string) {
    if (!held || deadline === null) return
    const trimmed = raw.trim()
    if (!trimmed) return
    const verdict = judge(index, trimmed)

    if (verdict.kind === 'miss') {
      setError(`“${trimmed}” is not in this ocean. try another.`)
      playSound('miss', !progress.sound)
      return
    }

    const taken = used.some((u) => normalize(u) === normalize(verdict.display))
    if (taken) {
      setError(`“${verdict.display}” has already been said this round.`)
      playSound('miss', !progress.sound)
      return
    }

    pass(verdict.display)
  }

  /* ------------------------------------------------------------------ lobby */

  if (screen === 'lobby') {
    return (
      <div className="stage party">
        <Scene mode="under" depth={0.15} />

        <header className="page-head">
          <button className="icon-btn" onClick={onHome} aria-label="Back to hub">
            ◀
          </button>
          <span className="kicker">PUFFER PARTY · LOCAL ROOM</span>
          <span className="head-spacer" />
        </header>

        <main className="party-lobby">
          <p className="kicker">MULTIPLAYER · ONE DEVICE</p>
          <h1 className="party-title">PUFFER PARTY</h1>
          <p className="party-lede">
            Name an answer and pass the puffer before it pops. Hidden fuse, shared by the room. Last one
            floating wins.
          </p>

          <section className="party-panel">
            <p className="kicker">WHO'S PLAYING</p>
            <div className="seat-inputs">
              {names.map((name, i) => (
                <div className="seat-input" key={i}>
                  <label htmlFor={`seat-${i}`}>PLAYER {i + 1}</label>
                  <input
                    id={`seat-${i}`}
                    value={name}
                    maxLength={16}
                    placeholder={`player ${i + 1}`}
                    onChange={(e) => setNames((prev) => prev.map((n, j) => (j === i ? e.target.value : n)))}
                  />
                  {names.length > PARTY_MIN_PLAYERS && (
                    <button
                      className="seat-remove"
                      onClick={() => setNames((prev) => prev.filter((_, j) => j !== i))}
                      aria-label={`Remove player ${i + 1}`}
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>

            {names.length < PARTY_MAX_PLAYERS && (
              <button className="btn ghost add-player" onClick={() => setNames((prev) => [...prev, ''])}>
                + ADD PLAYER
              </button>
            )}

            <details className="party-rules">
              <summary>HOW TO PLAY</summary>
              <ul className="rules">
                <li>Everyone shares one hidden fuse. It only runs while someone is holding the puffer.</li>
                <li>Name an answer nobody has used this round. A good answer passes the puffer on.</li>
                <li>If it pops on you, you lose a heart. Lose all {PARTY_HEARTS} and you are out.</li>
                <li>The fuse is paused while the device changes hands, then picks up where it left off.</li>
                <li>Last one floating wins.</li>
              </ul>
            </details>

            <button className="descent-btn" onClick={startGame}>
              ▼ START THE PARTY ▼
            </button>
            <p className="fineprint">
              no rooms, no sign-in: this is a pass-and-play table for {PARTY_MIN_PLAYERS}–{PARTY_MAX_PLAYERS} people on one
              screen.
            </p>
          </section>
        </main>
      </div>
    )
  }

  /* ----------------------------------------------------------------- winner */

  if (screen === 'winner') {
    return (
      <div className="stage party">
        <Scene mode="under" depth={0.4} />
        <div className="done-layer">
          <div className="done-card winner-card">
            <p className="kicker">LAST ONE FLOATING</p>
            <h1 className="winner-name">{winner}</h1>
            <Buddy id="puffer" size={88} className="bob" />
            <p className="verdict-sub">the puffer kept its mouth shut for you.</p>
            <div className="done-actions">
              <button className="btn primary" onClick={startGame}>
                PLAY AGAIN
              </button>
              <button className="btn ghost" onClick={onHome}>
                HUB ▲
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  /* ------------------------------------------------------------------- play */

  return (
    <div className="stage party">
      <Scene mode="under" depth={0.25} />

      <header className="page-head">
        <button className="icon-btn" onClick={onHome} aria-label="Leave the party">
          ◀
        </button>
        <span className="kicker">PUFFER PARTY · ROUND {round}</span>
        <span className="head-spacer" />
      </header>

      <div className="party-seats">
        {seats.map((seat, i) => (
          <div
            key={seat.id}
            className={`seat ${i === turn ? 'is-turn' : ''} ${seat.hearts === 0 ? 'is-out' : ''}`}
          >
            <span className="seat-name">{seat.name}</span>
            <span className="seat-hearts" aria-label={`${seat.hearts} hearts`}>
              {'♥'.repeat(seat.hearts)}
              {'♡'.repeat(PARTY_HEARTS - seat.hearts)}
            </span>
          </div>
        ))}
      </div>

      <section className="prompt-card party-card">
        <p className="prompt-kicker">CATEGORY · {held ? `${held.name} HOLDS THE PUFFER` : 'PASSING'}</p>
        <h1 className="prompt-text">{prompt.text}</h1>
        <p className="prompt-hint">▼ no repeats · a rare answer builds toward a heart ▼</p>
      </section>

      <div className="puffer-stage">
        <Buddy id="puffer" size={132} className={deadline ? 'puffer-live' : 'puffer-idle'} />
        <span className="fuse-tag">{deadline ? 'HIDDEN FUSE' : 'FUSE PAUSED'}</span>
      </div>

      <form
        className="dock party-dock"
        onSubmit={(e) => {
          e.preventDefault()
          submit(input)
        }}
      >
        <div className="dock-main">
          <div className="party-turn-line">
            <span className="kicker">{held ? `${held.name}'S TURN` : 'PASSING'}</span>
            {lastPass && <span className="pass-note">{lastPass}</span>}
          </div>
          <input
            ref={inputRef}
            className="answer-input"
            value={input}
            onChange={(e) => {
              setInput(e.target.value)
              if (error) setError(null)
            }}
            placeholder={deadline ? 'type an answer…' : 'wait for the handoff…'}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            maxLength={60}
            disabled={!deadline}
            aria-label="Your answer"
          />
          {error && <p className="dock-error">{error}</p>}
          {used.length > 0 && (
            <p className="used-line">
              <span>USED</span>
              {used.slice(-6).map((u) => (
                <em key={u}>{u}</em>
              ))}
            </p>
          )}
        </div>
        <button className="dive-btn" type="submit" disabled={!deadline || !input.trim()}>
          PASS
        </button>
      </form>

      {handoff && (
        <div className="overlay">
          <div className="handoff-card">
            <p className="kicker">PASS THE PUFFER</p>
            <h2 className="handoff-name">HAND IT TO {seats[handoff.to]?.name}</h2>
            <p className="verdict-sub">the fuse is paused while the device changes hands.</p>
            <button className="descent-btn" onClick={takePuffer}>
              TAKE THE PUFFER
            </button>
          </div>
        </div>
      )}

      {pop && (
        <div className="overlay">
          <div className="handoff-card pop-card">
            <p className="kicker">POP!</p>
            <h2 className="handoff-name">{pop} LOST A HEART</h2>
            <p className="verdict-sub">
              {(() => {
                const victim = seats.find((s) => s.name === pop)
                return victim && victim.hearts === 0
                  ? 'out of lives. the deep takes another.'
                  : `${victim?.hearts ?? 0} heart${victim?.hearts === 1 ? '' : 's'} left.`
              })()}
            </p>
            <button className="descent-btn" onClick={dismissPop}>
              KEEP FLOATING ▼
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
