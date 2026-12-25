import { useEffect, useState } from 'react'
import { Dashboard } from './pages/Dashboard'
import { English } from './pages/English'
import { Foundation } from './pages/Foundation'
import { Interview } from './pages/Interview'
import { Noc } from './pages/Noc'
import { Study } from './pages/Study'
import { Scenarios } from './pages/Scenarios'
import { SubnetLab } from './pages/SubnetLab'
import { STUDY_TOPICS, type StudyTopicId } from './data/studyTopics'
import { loadProgress, type ProgressState } from './lib/progress'

type Route =
  | 'home'
  | 'foundation'
  | 'subnet'
  | 'scenarios'
  | 'noc'
  | 'english'
  | 'interview'
  | StudyTopicId

const STUDY_IDS = new Set<string>(STUDY_TOPICS.map((topic) => topic.id))

function isStudyTopic(value: string): value is StudyTopicId {
  return STUDY_IDS.has(value)
}

function routeFromHash(hash: string): Route {
  if (hash.startsWith('#/nen')) return 'foundation'
  if (hash.startsWith('#/subnet')) return 'subnet'
  if (hash.startsWith('#/english')) return 'english'
  if (hash.startsWith('#/noc')) return 'noc'
  if (hash.startsWith('#/scenarios')) return 'scenarios'
  if (hash.startsWith('#/interview')) return 'interview'
  const topic = hash.replace('#/', '')
  if (isStudyTopic(topic)) return topic
  return 'home'
}

function hashFor(route: Route): string {
  if (route === 'home') return '#/'
  if (route === 'foundation') return '#/nen'
  return `#/${route}`
}

const NAV: { id: Route; label: string }[] = [
  { id: 'home', label: 'Tổng quan' },
  { id: 'foundation', label: 'Nền' },
  { id: 'subnet', label: 'Subnetting' },
  { id: 'switch', label: 'Học' },
  { id: 'scenarios', label: 'Tình huống' },
  { id: 'noc', label: 'Vận hành' },
  { id: 'english', label: 'Tiếng Anh' },
  { id: 'interview', label: 'Interview' },
]

export default function App() {
  const [route, setRoute] = useState<Route>(() =>
    routeFromHash(typeof window === 'undefined' ? '#/' : window.location.hash),
  )
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress())
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    try {
      return window.localStorage.getItem('ccna-review-theme') === 'dark'
    } catch {
      return false
    }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    try {
      window.localStorage.setItem('ccna-review-theme', dark ? 'dark' : 'light')
    } catch {
      // localStorage không khả dụng — vẫn giữ đổi giao diện trong phiên hiện tại
    }
  }, [dark])

  useEffect(() => {
    const onHash = () => setRoute(routeFromHash(window.location.hash))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    document
      .querySelector('.nav-item[aria-current="page"]')
      ?.scrollIntoView({ inline: 'nearest', block: 'nearest' })
  }, [route])

  function go(next: Route) {
    const hash = hashFor(next)
    if (window.location.hash !== hash) {
      window.location.hash = hash
    } else {
      setRoute(next)
    }
  }

  const studyActive = isStudyTopic(route)

  return (
    <div className="min-h-svh bg-page">
      <header className="site-header">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => go('home')} className="site-brand min-h-11 text-left">
              Ôn CCNA
            </button>
            <button
              type="button"
              aria-pressed={dark}
              onClick={() => setDark((current) => !current)}
              className="btn-quiet px-3"
            >
              {dark ? 'Sáng' : 'Tối'}
            </button>
          </div>
          <nav className="chip-scroll -mx-1 flex gap-x-1 overflow-x-auto px-1 sm:overflow-visible" aria-label="Chính">
            {NAV.map((item) => {
              const active = item.id === 'switch' ? studyActive : route === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => go(item.id)}
                  className="nav-item shrink-0"
                >
                  {item.label}
                </button>
              )
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-8 sm:py-12">
        {route === 'home' ? (
          <Dashboard
            progress={progress}
            onOpenFoundation={() => go('foundation')}
            onOpenSubnet={() => go('subnet')}
            onOpenStudy={(topicId) => go(topicId)}
            onOpenInterview={() => go('interview')}
            onOpenScenarios={() => go('scenarios')}
            onOpenNoc={() => go('noc')}
            onOpenEnglish={() => go('english')}
          />
        ) : null}
        {route === 'foundation' ? <Foundation /> : null}
        {route === 'subnet' ? <SubnetLab onProgress={setProgress} /> : null}
        {studyActive ? (
          <Study
            key={route}
            topicId={route}
            onOpenTopic={(topicId) => go(topicId)}
            onOpenInterview={() => go('interview')}
          />
        ) : null}
        {route === 'scenarios' ? <Scenarios /> : null}
        {route === 'noc' ? <Noc /> : null}
        {route === 'english' ? <English /> : null}
        {route === 'interview' ? <Interview onProgress={setProgress} progress={progress} /> : null}
      </main>
    </div>
  )
}
