import { EXAM_DOMAINS } from '../data/domains'
import { INTERVIEW_QUESTIONS } from '../data/interview'
import type { ProgressState } from '../lib/progress'

type DashboardProps = {
  progress: ProgressState
  onOpenSubnet: () => void
  onOpenInterview: () => void
}

export function Dashboard({
  progress,
  onOpenSubnet,
  onOpenInterview,
}: DashboardProps) {
  return (
    <div>
      <p className="text-sm text-mute">CCNA 200-301 · ôn phỏng vấn Network Engineer</p>
      <h1 className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">
        Ôn cấp tốc
      </h1>
      <p className="mt-4 max-w-2xl text-[15px] leading-7">
        v1.1 thi đến 02/02/2027. v2.0 bắt đầu từ 03/02/2027. App này ưu tiên v1.1.
      </p>

      <section className="mt-10">
        <h2 className="text-sm text-mute">Sáu domain và trọng số</h2>
        <ul className="mt-4 divide-y divide-line">
          {EXAM_DOMAINS.map((domain) => (
            <li key={domain.id} className="flex items-baseline justify-between gap-4 py-3">
              <span>{domain.name}</span>
              <span className="serif text-2xl">{domain.weight}%</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={onOpenSubnet}
          className="min-h-14 rounded-2xl bg-card px-5 py-4 text-left"
        >
          <span className="block text-sm text-mute">Lối tắt</span>
          <span className="mt-1 block text-xl">Subnetting Lab</span>
        </button>
        <button
          type="button"
          onClick={onOpenInterview}
          className="min-h-14 rounded-2xl bg-lilac px-5 py-4 text-left"
        >
          <span className="block text-sm text-mute">Lối tắt</span>
          <span className="mt-1 block text-xl">Interview Q&A</span>
        </button>
      </section>

      <p className="mt-8 text-sm text-mute">
        Đã mở {progress.openedQuestionIds.length}/{INTERVIEW_QUESTIONS.length} câu ·
        luyện đúng {progress.practiceCorrect}/{progress.practiceAttempts}
      </p>
    </div>
  )
}
