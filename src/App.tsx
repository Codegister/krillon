import { useCallback, useState } from 'react'
import Archive from './components/Archive'
import DiveView from './components/DiveView'
import Hub from './components/Hub'
import Packs from './components/Packs'
import Party from './components/Party'
import { archiveDive, endlessDive, localDateKey, newSeed, packDive, type Dive } from './lib/dive'
import {
  loadProgress,
  noteParty,
  recordDive,
  saveProgress,
  setBuddy,
  toggleSound,
  type BuddyId,
  type DiveRecord,
  type Progress,
} from './lib/storage'

type View = 'hub' | 'dive' | 'archive' | 'packs' | 'party'

export default function App() {
  const [progress, setProgress] = useState<Progress>(() => loadProgress())
  const [view, setView] = useState<View>('hub')
  const [dive, setDive] = useState<Dive | null>(null)
  const [today, setToday] = useState(() => localDateKey())

  const update = useCallback((fn: (p: Progress) => Progress) => {
    setProgress((prev) => {
      const next = fn(prev)
      saveProgress(next)
      return next
    })
  }, [])

  const goHome = useCallback(() => {
    setView('hub')
    setDive(null)
    setToday(localDateKey())
  }, [])

  const startEndless = useCallback(() => {
    const number = progress.endlessCount + 1
    setDive(endlessDive(number, newSeed()))
    setView('dive')
  }, [progress.endlessCount])

  const startDaily = useCallback((d: Dive) => {
    setDive(d)
    setView('dive')
  }, [])

  // Every archive run is practice: it is never handed back as a daily dive, so it
  // cannot overwrite a daily record or advance a streak.
  const startArchive = useCallback((date: string) => {
    setDive(archiveDive(date))
    setView('dive')
  }, [])

  const startPack = useCallback((packId: string) => {
    setDive(packDive(packId, newSeed()))
    setView('dive')
  }, [])

  const finish = useCallback((record: DiveRecord) => update((p) => recordDive(p, record)), [update])
  const finishParty = useCallback((won: boolean) => update((p) => noteParty(p, won)), [update])
  const chooseBuddy = useCallback((buddy: BuddyId) => update((p) => setBuddy(p, buddy)), [update])
  const flipSound = useCallback(() => update((p) => toggleSound(p)), [update])

  return (
    <>
      {view === 'hub' && (
        <Hub
          progress={progress}
          today={today}
          onBegin={startDaily}
          onEndless={startEndless}
          onArchive={() => setView('archive')}
          onPacks={() => setView('packs')}
          onParty={() => setView('party')}
          onSound={flipSound}
          onBuddy={chooseBuddy}
        />
      )}
      {view === 'dive' && dive && (
        <DiveView
          key={dive.id}
          dive={dive}
          sound={progress.sound}
          buddy={progress.buddy}
          onFinish={finish}
          onHome={goHome}
          onEndless={startEndless}
          onArchive={() => setView('archive')}
          onPacks={() => setView('packs')}
        />
      )}
      {view === 'archive' && (
        <Archive progress={progress} today={today} onPlay={startArchive} onHome={goHome} />
      )}
      {view === 'packs' && (
        <Packs progress={progress} onPlay={startPack} onHome={goHome} />
      )}
      {view === 'party' && (
        <Party progress={progress} onHome={goHome} onGame={finishParty} />
      )}
    </>
  )
}
