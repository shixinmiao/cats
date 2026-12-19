import { useMemo } from 'react'
import { SoundProvider } from './context/SoundContext'
import { Bi } from './components/Bi'
import { ui } from './i18n/ui'
import { TopNav } from './components/TopNav'
import { Hero } from './components/Hero'
import { Manifestos } from './components/Manifestos'
import { EntryCards } from './components/EntryCards'
import { HistoryAtlas } from './components/HistoryAtlas'
import { ArchiveReader } from './components/ArchiveReader'
import { QuizDesk } from './components/QuizDesk'
import { SourcesIndex } from './components/SourcesIndex'
import { useActiveSection } from './hooks/useActiveSection'
import './App.css'

export default function App() {
  const ids = useMemo(
    () => ['history', 'archive', 'experiment'],
    [],
  )
  const active = useActiveSection(ids, 64)

  return (
    <SoundProvider>
      <a className="skip-link" href="#contents">
        <Bi text={ui.skip} tone="compact" row />
      </a>
      <TopNav active={active} />
      <main id="main">
        <Hero />
        <EntryCards />
        <Manifestos />
        <HistoryAtlas />
        <ArchiveReader />
        <QuizDesk />
        <SourcesIndex />
      </main>
    </SoundProvider>
  )
}
