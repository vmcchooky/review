import {
  BLOCKS_26,
  FIELD_TIPS,
  LEARN_TIPS,
  METHOD_STEPS,
  PREFIX_ROWS,
} from '../data/subnetStudy'
import { RichText } from './RichText'

function TipList({ items }: { items: { title: string; fact: string }[] }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((item) => (
        <li key={item.title} className="fact-line">
          <p className="font-semibold">{item.title}</p>
          <p className="mt-1 text-sm">
            <RichText text={item.fact} />
          </p>
        </li>
      ))}
    </ul>
  )
}

export function SubnetStudy({ onOpenLab }: { onOpenLab: () => void }) {
  return (
    <div className="mt-10">
      <p className="max-w-2xl text-[15px]">
        <RichText text="Cách nhanh: tìm **octet interesting**, lấy **block size**, rồi khoanh block chứa IP." />
      </p>

      <section className="mt-10">
        <h2 className="text-sm text-mute">Bảng prefix cần thuộc</h2>
        <div className="mt-3 max-w-3xl overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-mute">
                <th className="py-2 pr-2 font-medium">Prefix</th>
                <th className="py-2 pr-2 font-medium">Mask</th>
                <th className="py-2 pr-2 font-medium">Block</th>
                <th className="py-2 pr-2 font-medium">Octet</th>
                <th className="py-2 font-medium">Host</th>
              </tr>
            </thead>
            <tbody>
              {PREFIX_ROWS.map((row) => (
                <tr
                  key={row.prefix}
                  className={`border-t border-line ${
                    row.prefix >= 24 && row.prefix <= 30 ? 'bg-lilac' : ''
                  }`}
                >
                  <td className="py-2 pr-2 serif text-base sm:text-lg">/{row.prefix}</td>
                  <td className="whitespace-nowrap py-2 pr-2">{row.mask}</td>
                  <td className="py-2 pr-2">{row.block}</td>
                  <td className="py-2 pr-2">{row.octet}</td>
                  <td className="whitespace-nowrap py-2">{row.hosts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-sm text-mute">Hàng tím: /24–/30, ưu tiên thuộc.</p>
      </section>

      <section className="mt-10">
        <h2 className="text-sm text-mute">Ví dụ block · 192.168.10.77/26</h2>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {BLOCKS_26.map((start) => {
            const active = start === 64
            return (
              <div
                key={start}
                className={`min-h-16 px-2 py-3 text-center ${active ? 'bg-usable' : 'bg-card'}`}
              >
                <p className="serif text-xl">{start}</p>
                <p className="text-xs text-mute">{start}–{start + 63}</p>
              </div>
            )
          })}
        </div>
        <p className="mt-3 text-sm">
          <RichText text="**77** nằm block **64**. Network **.64**, broadcast **.127**, usable **.65–.126**." />
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-sm text-mute">6 bước làm bài</h2>
        <TipList items={METHOD_STEPS} />
      </section>

      <section className="mt-10">
        <h2 className="text-sm text-mute">Mẹo học</h2>
        <TipList items={LEARN_TIPS} />
      </section>

      <section className="mt-10">
        <h2 className="text-sm text-mute">Thực chiến</h2>
        <TipList items={FIELD_TIPS} />
      </section>

      <button type="button" onClick={onOpenLab} className="btn-primary mt-10">
        Vào lab tính thử
      </button>
    </div>
  )
}
