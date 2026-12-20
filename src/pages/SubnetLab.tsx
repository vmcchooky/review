import { useMemo, useState } from 'react'
import { SubnetBar } from '../components/SubnetBar'
import { recordPracticeAttempt, type ProgressState } from '../lib/progress'
import {
  calculateSubnet,
  EXAMPLE_CIDRS,
  gradePractice,
  randomPracticeTarget,
  type PracticeAnswers,
  type PracticeGrade,
  type SubnetOk,
} from '../lib/subnet'

type SubnetLabProps = {
  onProgress: (progress: ProgressState) => void
}

const EMPTY_ANSWERS: PracticeAnswers = {
  network: '',
  broadcast: '',
  firstHost: '',
  lastHost: '',
  usableHosts: '',
}

function ResultRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-b border-line py-3 sm:flex-row sm:items-baseline sm:justify-between">
      <span className="text-sm text-mute">{label}</span>
      <span className="serif text-2xl leading-none sm:text-right">{value}</span>
    </div>
  )
}

function fieldClass(ok: boolean | null): string {
  if (ok === null) return 'border-line bg-paper'
  return ok ? 'border-usable bg-paper' : 'border-network bg-paper'
}

export function SubnetLab({ onProgress }: SubnetLabProps) {
  const [mode, setMode] = useState<'calc' | 'practice'>('calc')
  const [input, setInput] = useState('192.168.10.77/26')
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<SubnetOk | null>(() => {
    const initial = calculateSubnet('192.168.10.77/26')
    return initial.ok ? initial : null
  })

  const [practiceCidr, setPracticeCidr] = useState<string | null>(null)
  const [practiceTarget, setPracticeTarget] = useState<SubnetOk | null>(null)
  const [answers, setAnswers] = useState<PracticeAnswers>(EMPTY_ANSWERS)
  const [grade, setGrade] = useState<PracticeGrade | null>(null)
  const [showSolution, setShowSolution] = useState(false)

  const practiceResult = useMemo(() => {
    if (!practiceCidr) return null
    const solved = calculateSubnet(practiceCidr)
    return solved.ok ? solved : null
  }, [practiceCidr])

  function runCalculate(raw: string) {
    const solved = calculateSubnet(raw)
    if (!solved.ok) {
      setError(solved.error)
      setResult(null)
      return
    }
    setError(null)
    setResult(solved)
    setInput(solved.cidr)
  }

  function startPractice() {
    const next = randomPracticeTarget()
    setPracticeCidr(next.cidr)
    setPracticeTarget(next.result)
    setAnswers(EMPTY_ANSWERS)
    setGrade(null)
    setShowSolution(false)
  }

  function submitPractice() {
    if (!practiceTarget) return
    const nextGrade = gradePractice(practiceTarget, answers)
    setGrade(nextGrade)
    if (!nextGrade.allCorrect) setShowSolution(true)
    onProgress(recordPracticeAttempt(nextGrade.allCorrect))
  }

  return (
    <div>
      <p className="text-sm text-mute">IP Connectivity · tính đúng từng bit</p>
      <h1 className="mt-2 text-3xl font-medium tracking-tight">Subnetting Lab</h1>

      <div className="mt-6 flex gap-2">
        <button
          type="button"
          onClick={() => setMode('calc')}
          className={`min-h-11 rounded-full px-4 ${mode === 'calc' ? 'bg-ink text-paper' : 'bg-card'}`}
        >
          Tính
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('practice')
            if (!practiceCidr) startPractice()
          }}
          className={`min-h-11 rounded-full px-4 ${mode === 'practice' ? 'bg-ink text-paper' : 'bg-card'}`}
        >
          Luyện tập
        </button>
      </div>

      {mode === 'calc' ? (
        <section className="mt-8">
          <label htmlFor="cidr" className="text-sm text-mute">
            IP/CIDR
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              id="cidr"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') runCalculate(input)
              }}
              placeholder="192.168.10.77/26"
              className="min-h-12 flex-1 rounded-xl border border-line bg-paper px-4 serif text-xl"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
            />
            <button
              type="button"
              onClick={() => runCalculate(input)}
              className="min-h-12 rounded-xl bg-ink px-6 text-paper"
            >
              Tính
            </button>
          </div>
          {error ? <p className="mt-3 text-sm">{error}</p> : null}

          <div className="mt-4 flex flex-wrap gap-2">
            {EXAMPLE_CIDRS.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => runCalculate(example)}
                className="min-h-11 rounded-full bg-card px-4 serif"
              >
                {example}
              </button>
            ))}
          </div>

          {result ? (
            <div className="mt-8">
              <ResultRow label="Subnet mask" value={result.mask} />
              <ResultRow label="Wildcard mask" value={result.wildcard} />
              <ResultRow label="Network address" value={result.network} />
              <ResultRow label="Broadcast address" value={result.broadcast} />
              <ResultRow
                label="First usable host"
                value={result.firstHost ?? 'Không có dải host chuẩn'}
              />
              <ResultRow
                label="Last usable host"
                value={result.lastHost ?? 'Không có dải host chuẩn'}
              />
              <ResultRow
                label="Usable hosts"
                value={
                  result.usableHosts === null
                    ? result.prefix === 31
                      ? '2 địa chỉ, không trừ 2'
                      : '1 địa chỉ host'
                    : String(result.usableHosts)
                }
              />
              <ResultRow
                label={`Block size · octet ${result.interestingOctet}`}
                value={String(result.blockSize)}
              />

              {result.hostRangeNote ? (
                <p className="mt-4 text-sm leading-6">{result.hostRangeNote}</p>
              ) : null}

              <SubnetBar result={result} />

              <section className="mt-8">
                <h2 className="text-sm text-mute">Giải thích từng bước</h2>
                <ol className="mt-3 list-decimal space-y-3 pl-5 text-[15px] leading-7">
                  {result.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </section>
            </div>
          ) : null}
        </section>
      ) : (
        <section className="mt-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-mute">Đề random</p>
              <p className="serif mt-1 text-3xl">{practiceCidr ?? '—'}</p>
            </div>
            <button
              type="button"
              onClick={startPractice}
              className="min-h-12 rounded-xl bg-ink px-6 text-paper"
            >
              Random
            </button>
          </div>

          <form
            className="mt-6 grid gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              submitPractice()
            }}
          >
            {(
              [
                ['network', 'Network address'],
                ['broadcast', 'Broadcast address'],
                ['firstHost', 'First usable host'],
                ['lastHost', 'Last usable host'],
                ['usableHosts', 'Usable hosts'],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="block">
                <span className="text-sm text-mute">{label}</span>
                <input
                  value={answers[key]}
                  onChange={(event) =>
                    setAnswers((current) => ({ ...current, [key]: event.target.value }))
                  }
                  className={`mt-2 min-h-12 w-full rounded-xl border px-4 serif text-xl ${fieldClass(
                    grade ? grade[key] : null,
                  )}`}
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                />
                {grade && !grade[key] && practiceResult ? (
                  <span className="mt-1 block text-sm">
                    Đúng:{' '}
                    {key === 'usableHosts'
                      ? practiceResult.usableHosts
                      : practiceResult[key]}
                  </span>
                ) : null}
              </label>
            ))}

            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="submit" className="min-h-12 rounded-xl bg-ink px-6 text-paper">
                Chấm
              </button>
              <button
                type="button"
                onClick={() => setShowSolution(true)}
                className="min-h-12 rounded-xl bg-card px-6"
              >
                Xem lời giải
              </button>
            </div>
          </form>

          {grade ? (
            <p className="mt-4">
              {grade.allCorrect
                ? 'Đúng cả 5 ô.'
                : 'Có ô sai. Các ô sai được đánh dấu, kèm đáp án đúng.'}
            </p>
          ) : null}

          {showSolution && practiceResult ? (
            <div className="mt-8">
              <SubnetBar result={practiceResult} />
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-[15px] leading-7">
                {practiceResult.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          ) : null}
        </section>
      )}
    </div>
  )
}
