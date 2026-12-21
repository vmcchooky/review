import { useMemo, useState } from 'react'
import { RichText } from '../components/RichText'
import { StudyDrill } from '../components/StudyDrill'
import { StudyVisual } from '../components/StudyVisual'
import {
  STUDY_TOPICS,
  studyTopicById,
  type StudyTopicId,
} from '../data/studyTopics'

type StudyProps = {
  topicId: StudyTopicId
  onOpenTopic: (topicId: StudyTopicId) => void
  onOpenInterview: () => void
}

export function Study({ topicId, onOpenTopic, onOpenInterview }: StudyProps) {
  const topic = studyTopicById(topicId) ?? STUDY_TOPICS[0]
  const [sectionId, setSectionId] = useState(topic.sections[0]?.id ?? '')

  const section = useMemo(() => {
    return topic.sections.find((item) => item.id === sectionId) ?? topic.sections[0]
  }, [sectionId, topic])

  return (
    <div>
      <p className="text-sm text-mute">
        Bước {topic.step} · {topic.nav}
      </p>
      <h1 className="mt-2 text-3xl font-medium tracking-tight">{topic.title}</h1>
      <p className="mt-2 text-sm text-mute">{topic.subtitle}</p>

      <div className="tab-row mt-8" role="tablist" aria-label="Chủ đề học">
        {STUDY_TOPICS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === topic.id}
            onClick={() => {
              onOpenTopic(item.id)
              setSectionId(studyTopicById(item.id)?.sections[0]?.id ?? '')
            }}
            className="tab-item"
          >
            {item.nav}
          </button>
        ))}
      </div>

      <div className="tab-row mt-1" role="tablist" aria-label="Phần trong chủ đề">
        {topic.sections.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={section?.id === item.id}
            onClick={() => setSectionId(item.id)}
            className="tab-item"
          >
            {item.label}
          </button>
        ))}
      </div>

      {section ? (
        <section className="mt-10">
          <p className="max-w-2xl text-[15px]">
            <RichText text={section.lead} />
          </p>
          <StudyVisual id={section.visual} />

          <ul className="mt-8 space-y-3 text-[15px]">
            {section.facts.map((fact) => (
              <li key={fact} className="fact-line">
                <RichText text={fact} />
              </li>
            ))}
          </ul>

          <h2 className="mt-10 text-sm text-mute">Mẹo học</h2>
          <ul className="mt-3 space-y-3">
            {section.learn.map((item) => (
              <li key={item.title} className="fact-line">
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1 text-sm">
                  <RichText text={item.fact} />
                </p>
              </li>
            ))}
          </ul>

          <h2 className="mt-10 text-sm text-mute">Thực chiến</h2>
          <ul className="mt-3 space-y-3">
            {section.field.map((item) => (
              <li key={item.title} className="fact-line-warm">
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1 text-sm">
                  <RichText text={item.fact} />
                </p>
              </li>
            ))}
          </ul>

          {section.commands && section.commands.length > 0 ? (
            <div className="mt-10">
              <h2 className="text-sm text-mute">Lệnh</h2>
              <ul className="mt-3 max-w-xl space-y-1">
                {section.commands.map((command) => (
                  <li key={command} className="cmd-line">
                    {command}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {section.drill ? <StudyDrill key={`${topic.id}-${section.id}`} kind={section.drill} /> : null}

          <button type="button" onClick={onOpenInterview} className="btn-primary mt-10">
            Hỏi đáp Interview
          </button>
        </section>
      ) : null}
    </div>
  )
}
