import { ENGLISH_QA, ENGLISH_SCRIPTS } from '../data/english'

export function English() {
  return (
    <div>
      <p className="text-sm text-mute">English Interview · B1–B2</p>
      <h1 className="mt-2 text-3xl font-medium tracking-tight">Nói tiếng Anh</h1>
      <p className="mt-3 max-w-xl text-[15px] text-mute">
        Học thuộc theo cụm ngắn: đọc to script mẫu, tự rút gọn còn 3 ý chính, rồi nói lại không nhìn chữ.
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-medium tracking-tight">Script cá nhân</h2>
        <div className="mt-5 space-y-8">
          {ENGLISH_SCRIPTS.map((script) => (
            <article key={script.id} className="border-b border-line pb-8">
              <h3 className="text-lg font-medium">{script.title}</h3>
              <p className="mt-1 text-sm text-mute">{script.when}</p>
              <div className="mt-4 space-y-2">
                {script.lines.map((line, index) => (
                  <p key={index} className="fact-line text-[15px] leading-7">
                    {line}
                  </p>
                ))}
              </div>
              <p className="mt-4 text-sm leading-6">
                <span className="font-semibold">Từ khóa để nhớ: </span>
                {script.vocab.map((item) => `${item.word} — ${item.meaning}`).join(' · ')}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-medium tracking-tight">10 câu kỹ thuật — trả lời mẫu 3–5 câu</h2>
        <p className="mt-2 max-w-xl text-[15px] text-mute">
          Bấm vào câu hỏi để xem đáp án mẫu. Mục tiêu không phải học thuộc từng chữ: nắm 1 câu định
          nghĩa + 1 câu cơ chế + 1 lệnh/ký hiệu kiểm tra là trả lời được.
        </p>
        <div className="mt-5 space-y-3">
          {ENGLISH_QA.map((qa, index) => (
            <details key={qa.id} className="border border-line px-4 py-3">
              <summary className="min-h-11 cursor-pointer text-[15px] font-medium">
                {index + 1}. {qa.question}
              </summary>
              <div className="mt-2 pb-2">
                <div className="space-y-2">
                  {qa.answer.map((line, lineIndex) => (
                    <p key={lineIndex} className="fact-line text-[15px] leading-7">
                      {line}
                    </p>
                  ))}
                </div>
                <p className="mt-3 text-sm">
                  <span className="font-semibold">Keywords: </span>
                  {qa.keywords.join(' · ')}
                </p>
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}
