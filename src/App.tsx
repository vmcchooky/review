import { useEffect, useState } from 'react'
import { Dashboard } from './pages/Dashboard'
import { Interview } from './pages/Interview'
import { SubnetLab } from './pages/SubnetLab'
import { loadProgress, type ProgressState } from './lib/progress'

type Route = 'home' | 'subnet' | 'interview'

function routeFromHash(hash: string): Route {
  if (hash.startsWith('#/subnet')) return 'subnet'
  if (hash.startsWith('#/interview')) return 'interview'
  return 'home'
}

export default function App() {
  const [route, setRoute] = useState<Route>(() =>
    routeFromHash(typeof window === 'undefined' ? '#/' : window.location.hash),
  )
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress())

  useEffect(() => {
    const onHash = () => setRoute(routeFromHash(window.location.hash))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  function go(next: Route) {
    const hash = next === 'home' ? '#/' : `#/${next}`
    if (window.location.hash !== hash) {
      window.location.hash = hash
    } else {
      setRoute(next)
    }
  }

  return (
    <div className="min-h-svh bg-page px-3 py-4 sm:px-6 sm:py-8">
      <div className="mx-auto w-full max-w-3xl rounded-[28px] bg-paper px-5 py-6 sm:px-10 sm:py-10">
        <nav className="flex flex-wrap gap-2">
          {(
            [
              ['home', 'Tổng quan'],
              ['subnet', 'Subnetting'],
              ['interview', 'Interview'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => go(id)}
              className={`min-h-11 rounded-full px-4 ${route === id ? 'bg-ink text-paper' : 'bg-card'}`}
            >
              {label}
            </button>
          ))}
        </nav>

        <main className="mt-8">
          {route === 'home' ? (
            <Dashboard
              progress={progress}
              onOpenSubnet={() => go('subnet')}
              onOpenInterview={() => go('interview')}
            />
          ) : null}
          {route === 'subnet' ? <SubnetLab onProgress={setProgress} /> : null}
          {route === 'interview' ? <Interview onProgress={setProgress} /> : null}
        </main>
      </div>
    </div>
  )
}
