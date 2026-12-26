import { useEffect, useMemo, useState } from 'react'
import { BitStrip } from '../components/BitStrip'
import { StepFacts } from '../components/StepFacts'
import { SubnetBar } from '../components/SubnetBar'
import { SubnetStudy } from '../components/SubnetStudy'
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

function ResultRow({
  label,
  value,
  tone,
}: {
  label: string
  value: string
  tone?: 'network' | 'usable' | 'broadcast'
}) {
  const bar =
    tone === 'network'
      ? 'border-l-4 border-network pl-3'
      : tone === 'usable'
        ? 'border-l-4 border-usable pl-3'
        : tone === 'broadcast'
          ? 'border-l-4 border-broadcast pl-3'
          : ''

  return (
    <div className={`flex flex-col gap-1 border-b border-line py-3 sm:flex-row sm:items-baseline sm:justify-between ${bar}`}>
      <span className="text-sm text-mute">{label}</span>
      <span className="serif text-2xl leading-none sm:text-right">{value}</span>
    </div>
  )
}

function secondsLeftLabel(seconds: number): string {
  if (seconds <= 0) return 'Hết 60 giây — tự đánh giá độ trôi miệng của mình'
  const mm = Math.floor(seconds / 60)
  const ss = String(seconds % 60).padStart(2, '0')
  return `${mm}:${ss} còn lại`
}

function fieldClass(ok: boolean | null): string {
  if (ok === null) return 'field serif text-xl'
  return ok ? 'field field-ok serif text-xl' : 'field field-bad serif text-xl'
}

function ResultBlock({ result }: { result: SubnetOk }) {
  return (
    <div className="mt-8">
      <ResultRow label="Subnet mask" value={result.mask} />
      <ResultRow label="Wildcard mask" value={result.wildcard} />
      <ResultRow label="Network address" value={result.network} tone="network" />
      <ResultRow label="Broadcast address" value={result.broadcast} tone="broadcast" />
      <ResultRow
        label="First usable host"
        value={result.firstHost ?? 'Không có dải host chuẩn'}
        tone="usable"
      />
      <ResultRow
        label="Last usable host"
        value={result.lastHost ?? 'Không có dải host chuẩn'}
        tone="usable"
      />
      <ResultRow
        label="Usable hosts"
        value={
          result.usableHosts === null
            ? result.prefix === 31
              ? '2 địa chỉ · không trừ 2'
              : '1 địa chỉ host'
            : String(result.usableHosts)
        }
        tone="usable"
      />
      <ResultRow
        label={`Block size · octet ${result.interestingOctet}`}
        value={String(result.blockSize)}
      />

      {result.hostRangeNote ? (
        <p className="mt-4 bg-lilac px-3 py-2 text-sm">{result.hostRangeNote}</p>
      ) : null}

      <SubnetBar result={result} />
      <BitStrip result={result} />

      <section className="mt-8">
        <h2 className="text-sm text-mute">Từng bước</h2>
        <StepFacts steps={result.steps} />
      </section>
    </div>
  )
}

export function SubnetLab({ onProgress }: SubnetLabProps) {
  const [mode, setMode] = useState<'study' | 'calc' | 'practice'>('study')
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
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null)
  const [timerRunning, setTimerRunning] = useState(false)

  useEffect(() => {
    if (!timerRunning) return
    const id = window.setInterval(() => {
      setSecondsLeft((current) => {
        if (current === null || current <= 1) {
          setTimerRunning(false)
          return 0
        }
        return current - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [timerRunning])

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
    setSecondsLeft(60)
    setTimerRunning(true)
  }

  function submitPractice() {
    if (!practiceTarget) return
    setTimerRunning(false)
    const nextGrade = gradePractice(practiceTarget, answers)
    setGrade(nextGrade)
    if (!nextGrade.allCorrect) setShowSolution(true)
    onProgress(recordPracticeAttempt(nextGrade.allCorrect))
  }

  return (
    <div>
      <p className="text-sm text-mute">Bước 2 · Subnetting</p>
      <h1 className="mt-2 text-3xl font-medium tracking-tight">Mẹo · Lab · Luyện</h1>

      <div className="seg mt-8" role="tablist" aria-label="Chế độ subnetting">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'study'}
          onClick={() => setMode('study')}
          className="seg-item"
        >
          Học
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'calc'}
          onClick={() => setMode('calc')}
          className="seg-item"
        >
          Tính
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'practice'}
          onClick={() => {
            setMode('practice')
            if (!practiceCidr) startPractice()
          }}
          className="seg-item"
        >
          Luyện tập
        </button>
      </div>

      {mode === 'study' ? <SubnetStudy onOpenLab={() => setMode('calc')} /> : null}

      {mode === 'calc' ? (
        <section className="mt-10">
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
              className="field flex-1 serif text-xl"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
            />
            <button type="button" onClick={() => runCalculate(input)} className="btn-primary">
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
                className="btn-quiet serif"
              >
                {example}
              </button>
            ))}
          </div>

          {result ? <ResultBlock result={result} /> : null}
        </section>
      ) : null}

      {mode === 'practice' ? (
        <section className="mt-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-mute">Đề random</p>
              <p className="serif mt-1 text-3xl">{practiceCidr ?? '—'}</p>
            </div>
            <button type="button" onClick={startPractice} className="btn-primary">
              Random
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span
              aria-live="polite"
              className={`serif px-3 py-2 text-xl tabular-nums ${
                secondsLeft !== null && secondsLeft <= 10 ? 'bg-network' : 'bg-card'
              }`}
            >
              {secondsLeft === null
                ? 'Timer: bấm Random để bắt đầu 60 giây'
                : secondsLeftLabel(secondsLeft)}
            </span>
            {timerRunning ? (
              <button
                type="button"
                className="btn-quiet"
                onClick={() => setTimerRunning(false)}
              >
                Dừng timer
              </button>
            ) : practiceCidr ? (
              <button
                type="button"
                className="btn-quiet"
                onClick={() => {
                  setSecondsLeft(60)
                  setTimerRunning(true)
                }}
              >
                Chạy lại 60 giây
              </button>
            ) : null}
            <span className="text-sm text-mute">
              Mục tiêu phỏng vấn: nói to các bước và điền đủ 5 ô trong 60 giây.
            </span>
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
                  className={`mt-2 ${fieldClass(grade ? grade[key] : null)}`}
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                />
                {grade && !grade[key] && practiceResult ? (
                  <span className="mt-1 block text-sm">
                    Đúng:{' '}
                    <strong>
                      {key === 'usableHosts'
                        ? practiceResult.usableHosts
                        : practiceResult[key]}
                    </strong>
                  </span>
                ) : null}
              </label>
            ))}

            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="submit" className="btn-primary">
                Chấm
              </button>
              <button type="button" onClick={() => setShowSolution(true)} className="btn-quiet min-h-12 px-6">
                Xem lời giải
              </button>
            </div>
          </form>

          {grade ? (
            <p className="mt-4">
              {grade.allCorrect ? (
                <mark className="bg-usable px-1">Đúng cả 5 ô.</mark>
              ) : (
                'Có ô sai. Ô sai được đánh dấu.'
              )}
            </p>
          ) : null}

          {showSolution && practiceResult ? <ResultBlock result={practiceResult} /> : null}
        </section>
      ) : null}
    </div>
  )
}
