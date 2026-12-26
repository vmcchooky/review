import { useMemo, useState } from 'react'
import { InterviewVisual } from '../components/InterviewVisual'
import { RichText } from '../components/RichText'
import {
  INTERVIEW_QUESTIONS,
  INTERVIEW_TOPICS,
  INTERVIEW_TRACKS,
  type InterviewQuestion,
  type InterviewTopicId,
  type InterviewTrack,
} from '../data/interview'
import {
  markQuestionOpened,
  toggleNotMastered,
  type ProgressState,
} from '../lib/progress'

type InterviewProps = {
  onProgress: (progress: ProgressState) => void
  progress: ProgressState
}

export function Interview({ onProgress, progress }: InterviewProps) {
  const [track, setTrack] = useState<InterviewTrack | 'all'>('fresher')
  const [topic, setTopic] = useState<InterviewTopicId | 'all'>('all')
  const [openIds, setOpenIds] = useState<string[]>([])
  const [focusMode, setFocusMode] = useState(false)
  const [focusIndex, setFocusIndex] = useState(0)

  const pool = useMemo(() => {
    if (track === 'all') return INTERVIEW_QUESTIONS
    return INTERVIEW_QUESTIONS.filter((item) => item.track === track)
  }, [track])

  const topics = useMemo(() => {
    const ids = new Set(pool.map((item) => item.topic))
    return INTERVIEW_TOPICS.filter((item) => ids.has(item.id))
  }, [pool])

  const questions = useMemo(() => {
    if (topic === 'all') return pool
    return pool.filter((item) => item.topic === topic)
  }, [pool, topic])

  const safeFocusIndex = Math.min(focusIndex, Math.max(questions.length - 1, 0))
  const focusQuestion = questions[safeFocusIndex]

  function selectTrack(next: InterviewTrack | 'all') {
    setTrack(next)
    setTopic('all')
    setFocusIndex(0)
  }

  function selectTopic(next: InterviewTopicId | 'all') {
    setTopic(next)
    setFocusIndex(0)
  }

  function toggle(id: string) {
    setOpenIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
    onProgress(markQuestionOpened(id))
  }

  function renderQuestion(item: InterviewQuestion) {
    const open = openIds.includes(item.id)
    const topicLabel = INTERVIEW_TOPICS.find((topicItem) => topicItem.id === item.topic)?.label
    const notMastered = progress.notMasteredQuestionIds.includes(item.id)
    return (
      <li key={item.id} className="border-b border-line py-6">
        <p className="text-sm text-mute">
          {item.track === 'fresher' ? 'Fresher' : 'CCNA'} · {topicLabel}
        </p>
        <h2 className="mt-2 max-w-3xl text-lg leading-7">{item.question}</h2>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => toggle(item.id)}
          className="reveal-btn mt-4"
        >
          {open ? 'Ẩn đáp án' : 'Hiện đáp án'}
        </button>
        <button
          type="button"
          aria-pressed={notMastered}
          onClick={() => onProgress(toggleNotMastered(item.id))}
          className={`reveal-btn mt-4 ml-2 ${notMastered ? 'bg-network' : ''}`}
        >
          {notMastered ? 'Đã đánh dấu chưa thuộc' : 'Chưa thuộc — ôn lại'}
        </button>
        {open ? (
          <div className="mt-6 space-y-6">
            <div className="bg-lilac px-5 py-4">
              <p className="text-sm text-mute">Nói</p>
              <p className="mt-2 text-[15px] leading-7">
                <RichText text={item.shortAnswer} />
              </p>
            </div>
            <InterviewVisual id={item.visual} />
            <ul className="space-y-3 text-[15px] leading-6">
              {item.facts.map((fact) => (
                <li key={fact} className="fact-line">
                  <RichText text={fact} />
                </li>
              ))}
            </ul>
            {item.commands && item.commands.length > 0 ? (
              <div>
                <p className="text-sm text-mute">Lệnh</p>
                <ul className="mt-2 max-w-xl space-y-1">
                  {item.commands.map((command) => (
                    <li key={command} className="cmd-line">
                      {command}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        ) : null}
      </li>
    )
  }

  return (
    <div>
      <p className="text-sm text-mute">Interview</p>
      <h1 className="mt-2 text-3xl font-medium tracking-tight">Câu hỏi</h1>
      <p className="mt-3 max-w-xl text-[15px] text-mute">
        Fresher hỏi nền, case, lệnh. CCNA đi sâu OSPF, ACL, STP. Đánh dấu “Chưa thuộc” để Dashboard
        gom lại ôn trước ngày phỏng vấn.
      </p>

      <div className="seg mt-8" role="tablist" aria-label="Nhóm câu hỏi">
        {INTERVIEW_TRACKS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={track === item.id}
            onClick={() => selectTrack(item.id)}
            className="seg-item"
          >
            {item.label}
          </button>
        ))}
      </div>

      {track === 'all' ? null : (
        <div className="tab-row mt-4" role="tablist" aria-label="Chủ đề">
          <button
            type="button"
            role="tab"
            aria-selected={topic === 'all'}
            onClick={() => selectTopic('all')}
            className="tab-item"
          >
            Mọi chủ đề
          </button>
          {topics.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={topic === item.id}
              onClick={() => selectTopic(item.id)}
              className="tab-item"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <p className="text-sm text-mute">
          {focusMode && focusQuestion
            ? `Câu ${safeFocusIndex + 1}/${questions.length} — chế độ tập trung`
            : `${questions.length} câu`}
        </p>
        <button
          type="button"
          aria-pressed={focusMode}
          onClick={() => setFocusMode((current) => !current)}
          className="btn-quiet px-4"
        >
          {focusMode ? 'Thoát tập trung — xem tất cả' : 'Chế độ tập trung từng câu'}
        </button>
        {focusMode ? (
          <>
            <button
              type="button"
              className="btn-quiet px-4 disabled:opacity-40"
              disabled={safeFocusIndex <= 0}
              onClick={() => setFocusIndex((current) => Math.max(current - 1, 0))}
            >
              Câu trước
            </button>
            <button
              type="button"
              className="btn-quiet px-4 disabled:opacity-40"
              disabled={safeFocusIndex >= questions.length - 1}
              onClick={() =>
                setFocusIndex((current) => Math.min(current + 1, questions.length - 1))
              }
            >
              Câu sau
            </button>
          </>
        ) : null}
      </div>

      <ul className="mt-2">
        {focusMode
          ? focusQuestion
            ? [renderQuestion(focusQuestion)]
            : null
          : questions.map((item) => renderQuestion(item))}
      </ul>
    </div>
  )
}
