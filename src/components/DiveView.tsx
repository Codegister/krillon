import { useEffect, useMemo, useRef, useState } from 'react'
import { buildIndex, judge } from '../lib/answers'
import type { Dive } from '../lib/dive'
import { prettyDate } from '../lib/dive'
import type { DiveRecord, RoundResult } from '../lib/storage'
import { MAX_DAY_SCORE, METRES_PER_POINT, TIERS, bandFor } from '../lib/tiers'
import DepthGauge from './DepthGauge'

const PREVIEW_MS = 3000
const ANSWER_MS = 25_000

type Phase = 'intro' | 'preview' | 'answering' | 'feedback' | 'done'

interface Props {
  dive: Dive
  onFinish: (record: DiveRecord) => void
  onHome: () => void
  onEndless: () => void
  onArchive: () => void
}

function shareText(dive: Dive, score: number, results: RoundResult[]): string {
  const grid = results.map((r) => (r.tier ? TIERS[r.tier].emoji : '⬛')).join('')
  const band = bandFor(score)
  const where =
    dive.mode === 'endless'
      ? `endless dive #${dive.diveNumber}`
      : dive.mode === 'archive'
        ? `practice · dive #${dive.dayNumber}`
        : `dive #${dive.dayNumber}`
  return [
    `FATHOM · ${where}`,
    grid,
    `${score}/${MAX_DAY_SCORE} · ${(score * METRES_PER_POINT).toLocaleString()}m`,
    band.verdict,
    'fathom · no ads, no paywalls, no account',
  ].join('\n')
}

export default function DiveView({ dive, onFinish, onHome, onEndless, onArchive }: Props) {
  const [phase, setPhase] = useState<Phase>('intro')
  const [round, setRound] = useState(0)
  const [results, setResults] = useState<RoundResult[]>([])
  const [input, setInput] = useState('')
  const [rejected, setRejected] = useState<string | null>(null)
  const [correction, setCorrection] = useState<string | null>(null)
  const [deadline, setDeadline] = useState<number | null>(null)
  const [now, setNow] = useState(() => Date.now())
  const [copied, setCopied] = useState(false)

  const saved = useRef(false)
  const pausedAt = useRef<number | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const indexes = useMemo(() => dive.prompts.map((p) => buildIndex(p)), [dive])
  const prompt = dive.prompts[round]
  const index = indexes[round]
  const total = dive.prompts.length
  const score = results.reduce((sum, r) => sum + r.score, 0)
  const metres = score * METRES_PER_POINT

  useEffect(() => {
    if (!deadline) return
    const id = window.setInterval(() => setNow(Date.now()), 90)
    return () => window.clearInterval(id)
  }, [deadline])

  useEffect(() => {
    if (!deadline || now < deadline) return
    if (phase === 'preview') {
      setPhase('answering')
      setDeadline(Date.now() + ANSWER_MS)
      setNow(Date.now())
    } else if (phase === 'answering') {
      pushResult({
        promptId: prompt.id,
        promptText: prompt.text,
        raw: '',
        answer: '—',
        tier: null,
        score: 0,
        msLeft: 0,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now, deadline, phase])

  useEffect(() => {
    if (phase === 'answering') inputRef.current?.focus()
  }, [phase, round])

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        pausedAt.current = Date.now()
      } else if (pausedAt.current) {
        const delta = Date.now() - pausedAt.current
        pausedAt.current = null
        setDeadline((d) => (d ? d + delta : d))
        setNow(Date.now())
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const begin = () => {
    setPhase('preview')
    setNow(Date.now())
    setDeadline(Date.now() + PREVIEW_MS)
  }

  function pushResult(result: RoundResult) {
    setResults((prev) => (prev.length > round ? prev : [...prev, result]))
    setDeadline(null)
    setRejected(null)
    setCorrection(null)
    setPhase('feedback')
    setInput('')
  }

  function submit(raw: string) {
    if (phase !== 'answering') return
    const trimmed = raw.trim()
    const verdict = judge(index, trimmed)

    if (verdict.kind === 'miss') {
      setRejected(trimmed)
      return
    }
    if (verdict.kind === 'correct') {
      setCorrection(verdict.suggestion)
      setInput(verdict.suggestion)
      setRejected(null)
      inputRef.current?.focus()
      return
    }
    pushResult({
      promptId: prompt.id,
      promptText: prompt.text,
      raw: trimmed,
      answer: verdict.display,
      tier: verdict.tier,
      score: TIERS[verdict.tier].score,
      msLeft: deadline ? Math.max(0, deadline - Date.now()) : 0,
    })
  }

  function advance() {
    const next = round + 1
    if (next >= total) {
      if (!saved.current) {
        saved.current = true
        onFinish({
          key: dive.id,
          mode: dive.mode,
          date: dive.date,
          dayNumber: dive.dayNumber,
          diveNumber: dive.diveNumber,
          score,
          results,
          finishedAt: Date.now(),
        })
      }
      setPhase('done')
      return
    }
    setRound(next)
    setInput('')
    setRejected(null)
    setCorrection(null)
    setPhase('preview')
    setNow(Date.now())
    setDeadline(Date.now() + PREVIEW_MS)
  }

  async function share() {
    const text = shareText(dive, score, results)
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const remaining = deadline ? Math.max(0, deadline - now) : 0
  const seconds = Math.ceil(remaining / 1000)
  const current = results[round]
  const band = bandFor(score)

  return (
    <div className="dive-shell">
      <header className="dive-top">
        <button className="wordmark small" onClick={onHome}>
          FATHOM
        </button>
        <div className="dive-meta">
          <span className="label">
            {dive.mode === 'endless' ? `endless #${dive.diveNumber}` : `dive #${dive.dayNumber}`}
          </span>
          <span className="label dim">{prettyDate(dive.date)}</span>
        </div>
        <div className="dive-numbers">
          <span className="label">
            score <b>{score}</b>
          </span>
          <span className="label">
            depth <b>{metres.toLocaleString()}m</b>
          </span>
        </div>
      </header>

      <div className="pips" aria-label={`Prompt ${Math.min(round + 1, total)} of ${total}`}>
        {dive.prompts.map((p, i) => {
          const done = results[i]
          return (
            <span
              key={p.id}
              className={`pip ${done ? 'done' : ''} ${i === round && phase !== 'done' ? 'active' : ''} ${done && !done.tier ? 'missed' : ''}`}
              style={done?.tier ? { background: TIERS[done.tier].color } : undefined}
            />
          )
        })}
      </div>

      <main className="stage">
        {phase === 'intro' && (
          <section className="panel intro-panel">
            <p className="label accent">
              {dive.mode === 'endless' ? 'the endless dive' : dive.mode === 'archive' ? 'practice run' : "today's dive"}
            </p>
            <h1 className="display">
              {dive.mode === 'endless' ? 'Dive again.' : dive.mode === 'archive' ? 'Back down.' : 'Seven prompts. One dive.'}
            </h1>
            <p className="lede">
              Name one thing for each prompt. The rarer your answer, the further you sink. Common answers keep
              you near the surface.
            </p>
            <ul className="rules">
              <li>
                <b>{total} prompts</b> · 25 seconds each · one answer per prompt
              </li>
              <li>
                Rare answers score <b>up to 100</b>. Obvious ones float.
              </li>
              <li>
                Every point sinks you <b>10 metres</b>. 700 is the trench floor.
              </li>
              <li>No ads, no unlock, no account. This one is just free.</li>
            </ul>
            {dive.mode === 'archive' && (
              <p className="practice-note">
                practice run · this cannot change a daily score or your streak
              </p>
            )}
            <button className="btn primary big" onClick={begin}>
              ▼ BEGIN DESCENT ▼
            </button>
            <p className="fineprint">the clock starts after a three-second look at the prompt</p>
          </section>
        )}

        {(phase === 'preview' || phase === 'answering') && prompt && (
          <section className="panel play-panel">
            <div className="play-top">
              <span className="label">
                prompt {round + 1} / {total}
              </span>
              <span className={`clock ${phase === 'answering' && seconds <= 5 ? 'urgent' : ''}`}>
                {phase === 'preview' ? '—' : seconds}
                <i>{phase === 'preview' ? '' : 's'}</i>
              </span>
            </div>

            <div className="timer">
              <div
                className="timer-fill"
                style={{
                  width:
                    phase === 'preview'
                      ? `${Math.max(0, (remaining / PREVIEW_MS) * 100)}%`
                      : `${Math.max(0, (remaining / ANSWER_MS) * 100)}%`,
                }}
              />
            </div>

            <h2 className="prompt">{prompt.text}</h2>

            {phase === 'preview' ? (
              <p className="preview-note">
                descending · the clock starts in <b>{Math.max(1, seconds)}</b>
              </p>
            ) : (
              <form
                className="answer-form"
                onSubmit={(e) => {
                  e.preventDefault()
                  submit(input)
                }}
              >
                <input
                  ref={inputRef}
                  className="answer-input"
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value)
                    if (rejected) setRejected(null)
                    if (correction) setCorrection(null)
                  }}
                  placeholder="type one thing…"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  maxLength={80}
                  aria-label="Your answer"
                />
                <button className="btn primary" type="submit" disabled={!input.trim()}>
                  DIVE
                </button>
              </form>
            )}

            {rejected && (
              <p className="reject">
                “{rejected}” — no echo. try again. <span className="dim">the clock keeps running.</span>
              </p>
            )}
            {correction && (
              <p className="correct">
                did you mean <b>{correction}</b>? <span className="dim">press DIVE again to send it.</span>
              </p>
            )}

            <p className="fineprint">
              plurals count as one. so do other names for the same thing. a near-miss gets a suggestion.
            </p>
          </section>
        )}

        {phase === 'feedback' && current && prompt && (
          <section className="panel feedback-panel">
            <p className="label">prompt {round + 1} / {total}</p>
            <h2 className="prompt small">{prompt.text}</h2>

            {current.tier ? (
              <div className={`verdict tier-${current.tier}`}>
                <span className="verdict-emoji">{TIERS[current.tier].emoji}</span>
                <div>
                  <p className="verdict-name">{TIERS[current.tier].name}</p>
                  <p className="verdict-blurb">{TIERS[current.tier].blurb}</p>
                </div>
                <span className="verdict-score">+{current.score}</span>
              </div>
            ) : (
              <div className="verdict tier-miss">
                <span className="verdict-emoji">⬛</span>
                <div>
                  <p className="verdict-name">No echo</p>
                  <p className="verdict-blurb">Nothing surfaced. The clock took it.</p>
                </div>
                <span className="verdict-score">+0</span>
              </div>
            )}

            {current.tier && (
              <p className="your-answer">
                you said <b>{current.answer}</b>
                {current.raw && current.raw.toLowerCase() !== current.answer.toLowerCase() && (
                  <span className="dim"> (from “{current.raw}”)</span>
                )}
              </p>
            )}

            <div className="feedback-foot">
              <span className="label">
                depth <b>{metres.toLocaleString()}m</b>
              </span>
              <button className="btn primary" onClick={advance}>
                {round + 1 >= total ? 'SURFACE ▲' : 'DESCEND ▼'}
              </button>
            </div>
          </section>
        )}

        {phase === 'done' && (
          <section className="panel done-panel">
            <p className="label accent">
              {dive.mode === 'endless'
                ? `∞ dive #${dive.diveNumber} complete`
                : dive.mode === 'archive'
                  ? `practice · dive #${dive.dayNumber}`
                  : `dive #${dive.dayNumber} complete`}
            </p>
            <div className="final-score">
              <span className="final-number">{score}</span>
              <span className="final-of">/ {MAX_DAY_SCORE}</span>
            </div>
            <p className="final-depth">{metres.toLocaleString()} metres</p>
            <p className={`final-band tier-${band.tier}`}>{band.verdict}</p>

            <div className="grid-share" aria-hidden="true">
              {results.map((r, i) => (
                <span key={i}>{r.tier ? TIERS[r.tier].emoji : '⬛'}</span>
              ))}
            </div>

            <ul className="recap">
              {results.map((r, i) => (
                <li key={i}>
                  <span className="recap-prompt">{r.promptText}</span>
                  <span className="recap-answer">
                    {r.tier ? r.answer : 'miss'}
                    {r.tier && <em style={{ color: TIERS[r.tier].color }}>{TIERS[r.tier].name}</em>}
                  </span>
                  <span className="recap-points">{r.score}</span>
                </li>
              ))}
            </ul>

            <div className="row-actions spread">
              <button className="btn primary" onClick={share}>
                {copied ? 'COPIED ✓' : 'COPY RESULT'}
              </button>
              <div className="row-actions">
                <button className="btn" onClick={onEndless}>
                  ∞ DIVE AGAIN
                </button>
                <button className="btn ghost" onClick={onArchive}>
                  ⟲ ARCHIVE
                </button>
                <button className="btn ghost" onClick={onHome}>
                  SURFACE ▲
                </button>
              </div>
            </div>
            {dive.mode === 'endless' && <p className="fineprint">no purchase, no limit. dive as often as you want.</p>}
            {dive.mode === 'archive' && (
              <p className="fineprint">not counted · your daily record and streak are untouched.</p>
            )}
          </section>
        )}
      </main>

      <DepthGauge score={score} />
    </div>
  )
}
