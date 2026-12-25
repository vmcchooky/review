import { useState } from 'react'
import { RichText } from '../components/RichText'
import { NOC_SECTIONS } from '../data/noc'
import { VLSM_EXAMPLE, VLSM_ROWS } from '../data/vlsm'

function PriorityTag({ priority }: { priority: string }) {
  return (
    <span
      className={`px-2 py-1 text-xs font-semibold ${
        priority === 'phai-hoc'
          ? 'bg-usable text-ink'
          : priority === 'nen-hoc'
            ? 'border border-line text-mute'
            : 'bg-card text-mute'
      }`}
    >
      {priority === 'phai-hoc' ? 'Phải học' : priority === 'nen-hoc' ? 'Nên học' : 'Bỏ được khi gấp'}
    </span>
  )
}

export function Noc() {
  const [activeId, setActiveId] = useState('zabbix-triage')
  const section = NOC_SECTIONS.find((s) => s.id === activeId) ?? NOC_SECTIONS[0]

  return (
    <div>
      <p className="text-sm text-mute">Vận hành NOC / IDC</p>
      <h1 className="mt-2 text-3xl font-medium tracking-tight">Trực vận hành</h1>
      <p className="mt-3 max-w-xl text-[15px] text-mute">
        Phần này bổ sung đúng thứ CCNA không dạy: nhận alert, khoanh phạm vi, tạo ticket, xử lý trong
        quyền hạn và bàn giao ca. Cuối trang là bảng GRE vs IPsec, 802.1X/RADIUS, EIGRP và bài VLSM.
      </p>

      <div className="tab-row mt-8 flex-wrap" role="tablist" aria-label="Chủ đề vận hành">
        {NOC_SECTIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === activeId}
            className="tab-item"
            onClick={() => setActiveId(item.id)}
          >
            {item.label}
          </button>
        ))}
        <button
          type="button"
          role="tab"
          aria-selected={activeId === 'vlsm'}
          className="tab-item"
          onClick={() => setActiveId('vlsm')}
        >
          VLSM
        </button>
      </div>

      {activeId === 'vlsm' ? (
        <section className="mt-10">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-2xl font-medium tracking-tight">VLSM — chia subnet theo nhu cầu</h2>
            <PriorityTag priority="phai-hoc" />
          </div>
          <p className="mt-3 max-w-2xl text-[15px] leading-7">
            <RichText text={VLSM_EXAMPLE} />
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="text-mute">
                  <th className="py-2 pr-3 font-medium">Subnet</th>
                  <th className="py-2 pr-3 font-medium">Nhu cầu (host)</th>
                  <th className="py-2 pr-3 font-medium">CIDR</th>
                  <th className="py-2 pr-3 font-medium">Network</th>
                  <th className="py-2 pr-3 font-medium">Usable</th>
                  <th className="py-2 font-medium">Broadcast</th>
                </tr>
              </thead>
              <tbody>
                {VLSM_ROWS.map((row) => (
                  <tr key={row.subnet} className="border-t border-line">
                    <td className="py-3 pr-3 font-medium">{row.subnet}</td>
                    <td className="py-3 pr-3">{row.need}</td>
                    <td className="serif py-3 pr-3 text-base">{row.cidr}</td>
                    <td className="serif py-3 pr-3 text-base">{row.network}</td>
                    <td className="serif py-3 pr-3 text-base">{row.usable}</td>
                    <td className="serif py-3 text-base">{row.broadcast}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-6 space-y-2">
            <li className="fact-line text-[15px] leading-6">
              Khi phỏng vấn, nói to thứ tự: <strong>sắp nhu cầu lớn → nhỏ</strong>, chọn prefix
              nhỏ nhất theo số bit host, cộng dồn block để lấy network kế tiếp.
            </li>
            <li className="fact-line text-[15px] leading-6">
              Broadcast của subnet trước cộng 1 chính là network của subnet sau — dấu kiểm tra nhanh
              để tự soát đáp án mà không cần máy tính.
            </li>
            <li className="fact-line text-[15px] leading-6">
              Bài này nối tiếp điểm yếu magic number: block size của từng prefix chính là khoảng
              nhảy giữa các network liên tiếp trong bảng.
            </li>
          </ul>
        </section>
      ) : (
        <section className="mt-10">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-2xl font-medium tracking-tight">{section.label}</h2>
            <PriorityTag priority={section.priority} />
          </div>
          <p className="mt-3 max-w-2xl text-[15px] leading-7">
            <RichText text={section.lead} />
          </p>

          <ul className="mt-6 space-y-3">
            {section.bullets.map((bullet) => (
              <li key={bullet} className="fact-line text-[15px] leading-7">
                <RichText text={bullet} />
              </li>
            ))}
          </ul>

          {section.rows ? (
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead>
                  <tr className="text-mute">
                    <th className="py-2 pr-3 font-medium">{section.rows[0].head}</th>
                    {section.rows[0].cells.map((cell) => (
                      <th key={cell} className="py-2 pr-3 font-medium">
                        {cell}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.rows.slice(1).map((row) => (
                    <tr key={row.head} className="border-t border-line align-top">
                      <th className="py-3 pr-3 font-medium">{row.head}</th>
                      {row.cells.map((cell) => (
                        <td key={cell} className="py-3 pr-3 leading-6">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}

          {section.callout ? (
            <div className="mt-8 bg-lilac px-5 py-4">
              <h3 className="text-sm font-semibold">{section.callout.title}</h3>
              <p className="mt-2 text-[15px] leading-7">
                <RichText text={section.callout.body} />
              </p>
            </div>
          ) : null}

          {section.commands && section.commands.length > 0 ? (
            <div className="mt-8">
              <h3 className="text-sm text-mute">Lệnh cần đọc được</h3>
              <ul className="mt-3 max-w-xl space-y-1">
                {section.commands.map((command) => (
                  <li key={command} className="cmd-line">
                    {command}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      )}
    </div>
  )
}
