import { useCallback, useState } from 'react'
import Archive from './components/Archive'
import DiveView from './components/DiveView'
import Home from './components/Home'
import Ocean from './components/Ocean'
import { archiveDive, endlessDive, localDateKey, newSeed, type Dive } from './lib/dive'
import { loadProgress, recordDive, saveProgress, type DiveRecord, type Progress } from './lib/storage'

type View = 'home' | 'dive' | 'archive'

export default function App() {
  const [progress, setProgress] = useState<Progress>(() => loadProgress())
  const [view, setView] = useState<View>('home')
  const [dive, setDive] = useState<Dive | null>(null)
  const [today, setToday] = useState(() => localDateKey())

  const goHome = useCallback(() => {
    setView('home')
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

  const finish = useCallback((record: DiveRecord) => {
    setProgress((prev) => {
      const next = recordDive(prev, record)
      saveProgress(next)
      return next
    })
  }, [])

  return (
    <>
      <Ocean />
      {view === 'home' && (
        <Home
          progress={progress}
          today={today}
          onBegin={startDaily}
          onEndless={startEndless}
          onArchive={() => setView('archive')}
        />
      )}
      {view === 'dive' && dive && (
        <DiveView
          key={dive.id}
          dive={dive}
          onFinish={finish}
          onHome={goHome}
          onEndless={startEndless}
          onArchive={() => setView('archive')}
        />
      )}
      {view === 'archive' && (
        <Archive
          progress={progress}
          today={today}
          onPlay={startArchive}
          onHome={goHome}
        />
      )}
    </>
  )
}
