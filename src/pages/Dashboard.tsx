import { EXAM_DOMAINS } from '../data/domains'
import { INTERVIEW_QUESTIONS } from '../data/interview'
import { STUDY_TOPICS, type StudyTopicId } from '../data/studyTopics'
import type { ProgressState } from '../lib/progress'

type DashboardProps = {
  progress: ProgressState
  onOpenFoundation: () => void
  onOpenSubnet: () => void
  onOpenStudy: (topicId: StudyTopicId) => void
  onOpenInterview: () => void
}

export function Dashboard({
  progress,
  onOpenFoundation,
  onOpenSubnet,
  onOpenStudy,
  onOpenInterview,
}: DashboardProps) {
  return (
    <div>
      <p className="text-sm text-mute">CCNA 200-301 · Network Engineer</p>
      <h1 className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">Ôn cấp tốc</h1>
      <p className="mt-4 max-w-xl text-[15px]">
        <mark className="bg-usable px-1">v1.1</mark> thi đến <strong>02/02/2027</strong>
        {' · '}
        v2.0 từ <strong>03/02/2027</strong>
      </p>
      <p className="mt-3 text-sm text-mute">
        Đã mở {progress.openedQuestionIds.length}/{INTERVIEW_QUESTIONS.length} câu · luyện đúng{' '}
        {progress.practiceCorrect}/{progress.practiceAttempts}
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(16rem,0.75fr)] lg:gap-16">
        <section>
          <h2 className="text-sm text-mute">Lộ trình ôn</h2>
          <ol className="mt-2">
            <li>
              <button type="button" onClick={onOpenFoundation} className="path-row">
                <span>
                  <span className="serif mr-3 text-lg text-mute">1</span>
                  Nền
                </span>
                <span className="text-sm text-mute">OSI · LAN · IPv6</span>
              </button>
            </li>
            <li>
              <button type="button" onClick={onOpenSubnet} className="path-row">
                <span>
                  <span className="serif mr-3 text-lg text-mute">2</span>
                  Subnetting
                </span>
                <span className="text-sm text-mute">Mẹo · Lab</span>
              </button>
            </li>
            {STUDY_TOPICS.map((topic) => (
              <li key={topic.id}>
                <button type="button" onClick={() => onOpenStudy(topic.id)} className="path-row">
                  <span>
                    <span className="serif mr-3 text-lg text-mute">{topic.step}</span>
                    {topic.title}
                  </span>
                  <span className="hidden text-sm text-mute sm:inline">{topic.subtitle}</span>
                </button>
              </li>
            ))}
            <li>
              <button type="button" onClick={onOpenInterview} className="path-row">
                <span>
                  <span className="serif mr-3 text-lg text-mute">10</span>
                  Interview
                </span>
                <span className="text-sm text-mute">Fresher · CCNA</span>
              </button>
            </li>
          </ol>
        </section>

        <section>
          <h2 className="text-sm text-mute">Domain · trọng số</h2>
          <ul className="mt-5 space-y-5">
            {EXAM_DOMAINS.map((domain) => (
              <li key={domain.id}>
                <div className="flex items-baseline justify-between gap-4">
                  <span>{domain.name}</span>
                  <span className="serif text-xl tabular-nums">{domain.weight}%</span>
                </div>
                <div className="mt-2 h-2 bg-card">
                  <div
                    className="h-2 bg-usable"
                    style={{ width: `${(domain.weight / 25) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
