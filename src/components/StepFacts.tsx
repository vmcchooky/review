import type { StepFact } from '../lib/subnet'

export function StepFacts({ steps }: { steps: StepFact[] }) {
  return (
    <ol className="mt-3 divide-y divide-line">
      {steps.map((step, index) => (
        <li
          key={step.label}
          className="grid grid-cols-[28px_minmax(0,1fr)] gap-x-3 gap-y-1 py-4 sm:grid-cols-[28px_120px_1fr] sm:items-baseline"
        >
          <span className="text-sm text-mute sm:row-span-1">{index + 1}</span>
          <span className="text-sm text-mute">{step.label}</span>
          <div className="col-start-2 sm:col-start-3">
            <p className="serif text-xl leading-none">{step.value}</p>
            <p className="mt-1 text-sm text-mute">{step.note}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
