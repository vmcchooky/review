import { useState } from 'react'
import { RichText } from '../components/RichText'
import { SCENARIOS, scenarioById } from '../data/scenarios'

function BlockList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-8">
      <h3 className="text-sm font-semibold">{title}</h3>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="fact-line text-[15px] leading-6">
            <RichText text={item} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Scenarios() {
  const [activeId, setActiveId] = useState(SCENARIOS[0].id)
  const item = scenarioById(activeId) ?? SCENARIOS[0]

  return (
    <div>
      <p className="text-sm text-mute">Tình huống sự cố · đọc output</p>
      <h1 className="mt-2 text-3xl font-medium tracking-tight">Xử lý sự cố</h1>
      <p className="mt-3 max-w-xl text-[15px] text-mute">
        Mỗi case đi theo quy trình NOC: đọc ticket (có thông tin nhiễu) → 5 phút đầu → đọc output để
        chẩn đoán → nguyên nhân gốc → xử lý → escalate/bàn giao ca → câu hỏi follow-up khi phỏng vấn.
      </p>

      <div className="tab-row mt-8 flex-wrap" role="tablist" aria-label="Chọn tình huống">
        {SCENARIOS.map((entry) => (
          <button
            key={entry.id}
            type="button"
            role="tab"
            aria-selected={entry.id === activeId}
            className="tab-item"
            onClick={() => setActiveId(entry.id)}
          >
            {entry.code} · {entry.title}
          </button>
        ))}
      </div>

      <article className="mt-8">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 className="text-2xl font-medium tracking-tight">
            {item.code} — {item.title}
          </h2>
          <span
            className={`px-2 py-1 text-xs font-semibold ${
              item.priority === 'phai-hoc' ? 'bg-usable text-ink' : 'bg-card text-mute'
            }`}
          >
            {item.priority === 'phai-hoc' ? 'Phải học' : 'Nên học'}
          </span>
          {item.tags.map((tag) => (
            <span key={tag} className="text-sm text-mute">
              {tag}
            </span>
          ))}
        </div>

        <section className="mt-6 bg-card px-5 py-4">
          <h3 className="text-sm font-semibold">Ticket lúc {item.ticket.time}</h3>
          <dl className="mt-3 grid gap-2 text-[15px] leading-6 sm:grid-cols-[7rem_1fr]">
            <dt className="text-sm text-mute">Người báo</dt>
            <dd>{item.ticket.reporter}</dd>
            <dt className="text-sm text-mute">Phạm vi</dt>
            <dd>{item.ticket.scope}</dd>
            <dt className="text-sm text-mute">Triệu chứng</dt>
            <dd>{item.ticket.symptom}</dd>
          </dl>
          <p className="fact-line-warm mt-4 text-sm leading-6">
            <span className="font-semibold">Thông tin nhiễu: </span>
            <RichText text={item.ticket.noise} />
          </p>
        </section>

        <BlockList title="Việc làm đầu tiên trong 5 phút" items={item.first5} />

        <section className="mt-8">
          <h3 className="text-sm font-semibold">{item.outputTitle}</h3>
          <pre className="cmd-line mt-3 overflow-x-auto whitespace-pre text-[13px] leading-6">
            {item.output}
          </pre>
        </section>

        <BlockList title="Đọc output — chẩn đoán" items={item.diagnosis} />

        <section className="mt-8 bg-lilac px-5 py-4">
          <h3 className="text-sm font-semibold">Nguyên nhân gốc</h3>
          <p className="mt-2 text-[15px] leading-7">
            <RichText text={item.rootCause} />
          </p>
        </section>

        <BlockList title="Cách xử lý" items={item.fix} />

        {item.commands.length > 0 ? (
          <section className="mt-8">
            <h3 className="text-sm font-semibold">Lệnh dùng trong case</h3>
            <ul className="mt-3 max-w-xl space-y-1">
              {item.commands.map((command) => (
                <li key={command} className="cmd-line">
                  {command}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className="grid gap-10 lg:grid-cols-2">
          <BlockList title="Khi nào escalate" items={item.escalateWhen} />
          <BlockList title="Ghi bàn giao ca" items={item.handover} />
        </div>

        <section className="mt-10">
          <h3 className="text-sm font-semibold">Câu hỏi follow-up — kiểu phỏng vấn thật</h3>
          <div className="mt-3 space-y-3">
            {item.followUps.map((fu) => (
              <details key={fu.question} className="border border-line px-4 py-3">
                <summary className="min-h-11 cursor-pointer text-[15px] font-medium">
                  {fu.question}
                </summary>
                <p className="mt-2 pb-2 text-[15px] leading-7">
                  <RichText text={fu.answer} />
                </p>
              </details>
            ))}
          </div>
        </section>
      </article>
    </div>
  )
}
