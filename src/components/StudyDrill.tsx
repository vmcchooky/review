import { useState } from 'react'
import { pickDr } from '../lib/ospfPick'
import { pickRoute } from '../lib/routePick'
import { pickRootBridge } from '../lib/stp'
import type { StudyDrillKind } from '../data/studyTopics'

const STP_SWITCHES = [
  { name: 'SW1', priority: 32768, mac: '0000.0000.0001' },
  { name: 'SW2', priority: 24576, mac: '0000.0000.0002' },
  { name: 'SW3', priority: 32768, mac: '0000.0000.0000' },
]

const ROUTES = [
  { prefix: '0.0.0.0', prefixLength: 0, ad: 1, metric: 0, label: 'S 0.0.0.0/0' },
  { prefix: '10.1.0.0', prefixLength: 16, ad: 1, metric: 0, label: 'S 10.1.0.0/16' },
  { prefix: '10.1.1.0', prefixLength: 24, ad: 110, metric: 20, label: 'O 10.1.1.0/24 metric 20' },
  { prefix: '10.1.1.0', prefixLength: 24, ad: 110, metric: 10, label: 'O 10.1.1.0/24 metric 10' },
]

const OSPF_ROUTERS = [
  { name: 'R1', priority: 1, routerId: '1.1.1.1' },
  { name: 'R2', priority: 100, routerId: '2.2.2.2' },
  { name: 'R3', priority: 0, routerId: '9.9.9.9' },
]

export function StudyDrill({ kind }: { kind: StudyDrillKind }) {
  const [picked, setPicked] = useState<string | null>(null)

  if (kind === 'stp') {
    const answer = pickRootBridge(STP_SWITCHES)?.name ?? ''
    return (
      <DrillShell
        title="Chọn root bridge"
        prompt="Priority thấp hơn thắng. Hòa thì MAC thấp hơn."
        options={STP_SWITCHES.map((item) => ({
          id: item.name,
          label: `${item.name} · pri ${item.priority} · ${item.mac}`,
        }))}
        picked={picked}
        answer={answer}
        onPick={setPicked}
      />
    )
  }

  if (kind === 'route') {
    const answer = pickRoute('10.1.1.8', ROUTES)?.label ?? ''
    return (
      <DrillShell
        title="Chọn route cho 10.1.1.8"
        prompt="Longest prefix → AD thấp → metric thấp."
        options={ROUTES.map((item) => ({ id: item.label, label: item.label }))}
        picked={picked}
        answer={answer}
        onPick={setPicked}
      />
    )
  }

  const answer = pickDr(OSPF_ROUTERS)?.name ?? ''
  return (
    <DrillShell
      title="Chọn DR"
      prompt="Priority cao hơn thắng. Priority 0 không làm DR."
      options={OSPF_ROUTERS.map((item) => ({
        id: item.name,
        label: `${item.name} · pri ${item.priority} · RID ${item.routerId}`,
      }))}
      picked={picked}
      answer={answer}
      onPick={setPicked}
    />
  )
}

function DrillShell({
  title,
  prompt,
  options,
  picked,
  answer,
  onPick,
}: {
  title: string
  prompt: string
  options: { id: string; label: string }[]
  picked: string | null
  answer: string
  onPick: (id: string) => void
}) {
  return (
    <section className="mt-10">
      <h2 className="text-sm text-mute">Thử nhanh</h2>
      <p className="mt-2 font-semibold">{title}</p>
      <p className="mt-1 text-sm text-mute">{prompt}</p>
      <div className="mt-4 grid gap-2">
        {options.map((option) => {
          const selected = picked === option.id
          const correct = picked !== null && option.id === answer
          const wrong = selected && option.id !== answer
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onPick(option.id)}
              className={`min-h-12 px-4 text-left ${
                correct ? 'bg-usable' : wrong ? 'bg-network' : selected ? 'bg-lilac' : 'bg-card'
              }`}
            >
              {option.label}
            </button>
          )
        })}
      </div>
      {picked ? (
        <p className="mt-3 text-sm">
          {picked === answer ? 'Đúng.' : `Đáp án: ${answer}`}
        </p>
      ) : null}
    </section>
  )
}
