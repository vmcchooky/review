import { useMemo, useState } from 'react'
import {
  INTERVIEW_QUESTIONS,
  INTERVIEW_TOPICS,
  type InterviewTopicId,
} from '../data/interview'
import { markQuestionOpened, type ProgressState } from '../lib/progress'

type InterviewProps = {
  onProgress: (progress: ProgressState) => void
}

export function Interview({ onProgress }: InterviewProps) {
  const [topic, setTopic] = useState<InterviewTopicId | 'all'>('all')
  const [openIds, setOpenIds] = useState<string[]>([])

  const questions = useMemo(() => {
    if (topic === 'all') return INTERVIEW_QUESTIONS
    return INTERVIEW_QUESTIONS.filter((item) => item.topic === topic)
  }, [topic])

  function toggle(id: string) {
    setOpenIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
    onProgress(markQuestionOpened(id))
  }

  return (
    <div>
      <p className="text-sm text-mute">Ngân hàng câu hỏi phỏng vấn</p>
      <h1 className="mt-2 text-3xl font-medium tracking-tight">Interview Q&A</h1>
      <p className="mt-3 text-[15px] leading-7">
        Đáp án ẩn mặc định. Lọc theo chủ đề, rồi mở từng câu.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTopic('all')}
          className={`min-h-11 rounded-full px-4 ${topic === 'all' ? 'bg-ink text-paper' : 'bg-card'}`}
        >
          Tất cả
        </button>
        {INTERVIEW_TOPICS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTopic(item.id)}
            className={`min-h-11 rounded-full px-4 ${topic === item.id ? 'bg-ink text-paper' : 'bg-card'}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <ul className="mt-8 space-y-4">
        {questions.map((item) => {
          const open = openIds.includes(item.id)
          return (
            <li key={item.id} className="rounded-2xl bg-card p-5">
              <p className="text-sm text-mute">
                {INTERVIEW_TOPICS.find((topicItem) => topicItem.id === item.topic)?.label}
              </p>
              <h2 className="mt-2 text-lg leading-7">{item.question}</h2>
              <button
                type="button"
                onClick={() => toggle(item.id)}
                className="mt-4 min-h-11 rounded-xl bg-paper px-4"
              >
                {open ? 'Ẩn đáp án' : 'Hiện đáp án'}
              </button>
              {open ? (
                <div className="mt-4 space-y-3 text-[15px] leading-7">
                  <p>
                    <span className="text-mute">Đáp án ngắn. </span>
                    {item.shortAnswer}
                  </p>
                  <p>{item.explanation}</p>
                  {item.commands && item.commands.length > 0 ? (
                    <div>
                      <p className="text-sm text-mute">Lệnh liên quan</p>
                      <ul className="mt-2 space-y-1 font-mono text-sm">
                        {item.commands.map((command) => (
                          <li key={command}>{command}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
