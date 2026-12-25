import { EXAM_DOMAINS } from '../data/domains'
import { INTERVIEW_QUESTIONS } from '../data/interview'
import type { StudyTopicId } from '../data/studyTopics'
import type { ProgressState } from '../lib/progress'

type DashboardProps = {
  progress: ProgressState
  onOpenFoundation: () => void
  onOpenSubnet: () => void
  onOpenStudy: (topicId: StudyTopicId) => void
  onOpenInterview: () => void
  onOpenScenarios: () => void
  onOpenNoc: () => void
  onOpenEnglish: () => void
}

type DayPlan = {
  day: string
  title: string
  priority: 'phai-hoc' | 'nen-hoc' | 'bo-duoc'
  desc: string
  links: { label: string; action: () => void }[]
}

function PriorityTag({ priority }: { priority: DayPlan['priority'] }) {
  return (
    <span
      className={`shrink-0 px-2 py-1 text-xs font-semibold ${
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

export function Dashboard({
  progress,
  onOpenFoundation,
  onOpenSubnet,
  onOpenStudy,
  onOpenInterview,
  onOpenScenarios,
  onOpenNoc,
  onOpenEnglish,
}: DashboardProps) {
  const notMastered = INTERVIEW_QUESTIONS.filter((item) =>
    progress.notMasteredQuestionIds.includes(item.id),
  )

  const days: DayPlan[] = [
    {
      day: 'Ngày 1',
      title: 'Nền + subnet tốc độ',
      priority: 'phai-hoc',
      desc: 'OSI/TCP-UDP/ARP lại cho chắc, rồi luyện subnet có timer 60 giây và nói thành lời: prefix → mask → octet interesting → block size → network → broadcast → usable. Kèm bài VLSM ở mục Vận hành.',
      links: [
        { label: 'Nền', action: onOpenFoundation },
        { label: 'Subnetting (timer 60s)', action: onOpenSubnet },
      ],
    },
    {
      day: 'Ngày 2',
      title: 'Switching',
      priority: 'phai-hoc',
      desc: 'VLAN/trunk/native VLAN, STP bầu root và vòng lặp, EtherChannel, các lệnh show vlan/trunk/spanning-tree phải đọc vanh vách.',
      links: [{ label: 'Switching', action: () => onOpenStudy('switch') }],
    },
    {
      day: 'Ngày 3',
      title: 'Routing + services + 26 câu Fresher',
      priority: 'phai-hoc',
      desc: 'Định tuyến (longest prefix, AD, HSRP), OSPF neighbor/DR, DHCP/DNS/NAT/NTP, troubleshooting theo tầng. Xong thì làm toàn bộ 26 câu Fresher ở Interview và đánh dấu câu "chưa thuộc".',
      links: [
        { label: 'Routing', action: () => onOpenStudy('route') },
        { label: 'OSPF', action: () => onOpenStudy('ospf') },
        { label: 'IP Services', action: () => onOpenStudy('service') },
        { label: '26 câu Fresher', action: onOpenInterview },
      ],
    },
    {
      day: 'Ngày 4',
      title: 'Bảo mật / VPN / Wireless',
      priority: 'phai-hoc',
      desc: 'ACL và chỗ đặt ACL, L2 security, AAA, IPsec vs GRE, 802.1X/RADIUS và WPA2-Enterprise trong mục Vận hành.',
      links: [
        { label: 'Security', action: () => onOpenStudy('secure') },
        { label: 'GRE · 802.1X trong Vận hành', action: onOpenNoc },
      ],
    },
    {
      day: 'Ngày 5',
      title: 'Vận hành NOC',
      priority: 'phai-hoc',
      desc: 'Zabbix triage, SNMP polling vs trap, NetFlow, ticket/SLA/escalation/handover, Linux sinh tồn, Microsoft 365/AD cơ bản. Học kèm 6 case ở mục Tình huống: đọc output thật trước khi sửa.',
      links: [
        { label: 'Vận hành NOC', action: onOpenNoc },
        { label: '6 tình huống sự cố', action: onOpenScenarios },
      ],
    },
    {
      day: 'Ngày 6',
      title: 'Tiếng Anh + mock nói',
      priority: 'phai-hoc',
      desc: 'Thuộc lòng self-introduction 60–90 giây, giới thiệu MoonStorm và báo cáo cuối kỳ đúng tên, why Viettel IDC/CMC, vì sao chưa có CCNA (kế hoạch thi đầu 01/2027), điểm yếu magic number. Tự vấn miệng từ danh sách câu chưa thuộc ở cột bên phải.',
      links: [
        { label: 'English Interview', action: onOpenEnglish },
        { label: 'Câu chưa thuộc', action: onOpenInterview },
      ],
    },
    {
      day: 'Ngày 7',
      title: 'Mock tổng',
      priority: 'phai-hoc',
      desc: 'Chạy thử phỏng vấn 45 phút theo đúng hai vai: NOC IDC (alert → khoanh phạm vi → output → escalate/handover) và Fresher CMC (nền + case doanh nghiệp). Chỉ ôn lại câu sai và danh sách chưa thuộc, giữ sức cho ngày phỏng vấn thật.',
      links: [
        { label: 'Tình huống', action: onOpenScenarios },
        { label: 'Interview', action: onOpenInterview },
        { label: 'Subnet bấm giờ', action: onOpenSubnet },
      ],
    },
  ]

  return (
    <div>
      <p className="text-sm text-mute">Ôn phỏng vấn · 7 ngày · NOC Viettel IDC &amp; Fresher CMC Telecom</p>
      <h1 className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">Lộ trình 7 ngày</h1>
      <p className="mt-3 max-w-xl text-sm text-mute">
        Đã mở {progress.openedQuestionIds.length}/{INTERVIEW_QUESTIONS.length} câu · luyện subnet đúng{' '}
        {progress.practiceCorrect}/{progress.practiceAttempts} · chưa thuộc{' '}
        {progress.notMasteredQuestionIds.length} câu
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(16rem,0.75fr)] lg:gap-16">
        <section>
          <h2 className="text-sm text-mute">Kế hoạch theo ngày — nhãn Phải học là phần quyết định đỗ/trượt</h2>
          <ol className="mt-2">
            {days.map((plan) => (
              <li key={plan.day} className="border-b border-line py-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="serif mr-1 text-lg text-mute">{plan.day}</span>
                  <span className="font-medium">{plan.title}</span>
                  <PriorityTag priority={plan.priority} />
                </div>
                <p className="mt-2 max-w-2xl text-[15px] leading-7">{plan.desc}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {plan.links.map((link) => (
                    <button
                      key={link.label}
                      type="button"
                      onClick={link.action}
                      className="btn-quiet px-4"
                    >
                      {link.label}
                    </button>
                  ))}
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 bg-card px-5 py-4">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-medium">Bỏ được khi gấp</h2>
              <PriorityTag priority="bo-duoc" />
            </div>
            <p className="mt-2 text-[15px] leading-7">
              Automation / REST / Ansible / Terraform, SDN và JSON nằm ở cuối giáo trình CCNA 200-301,
              gần như không quyết định vòng fresher NOC. Chỉ mở khi đã xong 7 ngày ở trên và còn dư
              thời gian; đừng học phần này thay cho tình huống sự cố và vận hành.
            </p>
            <button
              type="button"
              onClick={() => onOpenStudy('auto')}
              className="btn-quiet mt-3 px-4"
            >
              Automation — học cuối
            </button>
          </div>
        </section>

        <div className="space-y-12">
          <section className="bg-lilac px-5 py-4">
            <h2 className="text-sm font-semibold">Câu chưa thuộc — ôn lại trước khi phỏng vấn</h2>
            {notMastered.length === 0 ? (
              <p className="mt-2 text-sm leading-6">
                Chưa đánh dấu câu nào. Trong mục Interview, câu nào nói chưa trôi miệng thì bấm{' '}
                <strong>“Chưa thuộc — ôn lại”</strong>, danh sách sẽ đọng lại tại đây theo đúng thứ tự
                cần xử lý.
              </p>
            ) : (
              <>
                <ul className="mt-3 space-y-2">
                  {notMastered.map((item) => (
                    <li key={item.id} className="text-sm leading-6">
                      {item.question}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={onOpenInterview}
                  className="btn-primary mt-4 min-h-11 px-4"
                >
                  Ôn lại {notMastered.length} câu này
                </button>
              </>
            )}
          </section>

          <section>
            <h2 className="text-sm text-mute">Domain CCNA 200-301 · trọng số thi (tham khảo)</h2>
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
            <p className="mt-4 text-sm text-mute">
              Trọng số này là cho bài thi chứng chỉ, không phải trọng số phỏng vấn NOC/fresher — thứ tự
              học ở cột trái mới là thứ tự ưu tiên cho 7 ngày tới.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
