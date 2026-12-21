import type { InterviewVisualId } from '../data/interview'

function ChipRow({
  items,
}: {
  items: { label: string; sub?: string; tone?: 'card' | 'usable' | 'lilac' | 'peach' }[]
}) {
  const fill = {
    card: 'bg-card',
    usable: 'bg-usable',
    lilac: 'bg-lilac',
    peach: 'bg-network',
  }

  return (
    <div className="mt-5 grid gap-2 sm:grid-cols-2">
      {items.map((item) => (
        <div key={`${item.label}-${item.sub ?? ''}`} className={`px-4 py-3 ${fill[item.tone ?? 'card']}`}>
          <p className="font-semibold">{item.label}</p>
          {item.sub ? <p className="mt-1 text-sm text-mute">{item.sub}</p> : null}
        </div>
      ))}
    </div>
  )
}

function StepList({
  steps,
}: {
  steps: { label: string; sub: string; tone?: 'card' | 'usable' | 'lilac' | 'peach' }[]
}) {
  const fill = {
    card: 'bg-card',
    usable: 'bg-usable',
    lilac: 'bg-lilac',
    peach: 'bg-network',
  }

  return (
    <ol className="mt-5 space-y-2">
      {steps.map((step, index) => (
        <li key={step.label} className={`flex gap-3 px-4 py-3 ${fill[step.tone ?? 'card']}`}>
          <span className="serif w-6 shrink-0 text-xl">{index + 1}</span>
          <span>
            <span className="block font-semibold">{step.label}</span>
            <span className="mt-1 block text-sm text-mute">{step.sub}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}

function ArpPath() {
  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      <div className="bg-usable px-4 py-4">
        <p className="text-sm text-mute">Cùng subnet</p>
        <p className="mt-2 font-semibold">ARP IP đích</p>
        <p className="mt-3 text-sm">PC → MAC host kia</p>
        <p className="mt-1 font-mono text-sm">192.168.10.20</p>
      </div>
      <div className="bg-network px-4 py-4">
        <p className="text-sm text-mute">Khác subnet</p>
        <p className="mt-2 font-semibold">ARP default gateway</p>
        <p className="mt-3 text-sm">PC → MAC gateway</p>
        <p className="mt-1 font-mono text-sm">192.168.10.1</p>
      </div>
    </div>
  )
}

function UrlPath() {
  return (
    <StepList
      steps={[
        { label: 'DNS', sub: 'google.com → IP', tone: 'lilac' },
        { label: 'TCP handshake', sub: 'SYN → SYN-ACK → ACK', tone: 'card' },
        { label: 'TLS', sub: 'HTTPS cổng 443', tone: 'usable' },
        { label: 'HTTP', sub: 'GET trang web', tone: 'card' },
        { label: 'Ping khác web', sub: 'ICMP echo, không mở HTTP', tone: 'peach' },
      ]}
    />
  )
}

function DeviceRoles() {
  return (
    <ChipRow
      items={[
        { label: 'Hub · L1', sub: 'Lặp bit. Chung collision.', tone: 'card' },
        { label: 'Switch · L2', sub: 'Forward theo MAC.', tone: 'lilac' },
        { label: 'Router · L3', sub: 'Nối các mạng / subnet.', tone: 'usable' },
        { label: 'L3 switch', sub: 'Switch + SVI route VLAN.', tone: 'peach' },
      ]}
    />
  )
}

function DomainSplit() {
  return (
    <div className="mt-5 space-y-2">
      <div className="grid gap-2 sm:grid-cols-3">
        <div className="flex min-h-24 flex-col justify-center bg-card px-4 py-3">
          <p className="font-semibold">Hub</p>
          <p className="mt-1 text-sm text-mute">1 collision · 1 broadcast</p>
        </div>
        <div className="flex min-h-24 flex-col justify-center bg-lilac px-4 py-3">
          <p className="font-semibold">Switch</p>
          <p className="mt-1 text-sm text-mute">Mỗi cổng 1 collision · mỗi VLAN 1 broadcast</p>
        </div>
        <div className="flex min-h-24 flex-col justify-center bg-usable px-4 py-3">
          <p className="font-semibold">Router</p>
          <p className="mt-1 text-sm text-mute">Mỗi interface 1 broadcast</p>
        </div>
      </div>
    </div>
  )
}

function SameSubnet() {
  return (
    <div className="mt-5 space-y-2">
      <div className="bg-usable px-4 py-3">
        <p className="font-mono text-sm">192.168.10.10/24 AND 255.255.255.0</p>
        <p className="mt-1 font-semibold">= 192.168.10.0 · cùng subnet</p>
      </div>
      <div className="bg-usable px-4 py-3">
        <p className="font-mono text-sm">192.168.10.200/24 AND 255.255.255.0</p>
        <p className="mt-1 font-semibold">= 192.168.10.0 · ARP thẳng host</p>
      </div>
      <div className="bg-network px-4 py-3">
        <p className="font-mono text-sm">192.168.11.10/24 AND 255.255.255.0</p>
        <p className="mt-1 font-semibold">= 192.168.11.0 · khác subnet, cần gateway</p>
      </div>
    </div>
  )
}

function HostCli() {
  const commands = [
    ['ipconfig /all', 'IP, mask, gateway, DNS'],
    ['ping', 'ICMP tới gateway hoặc IP'],
    ['tracert', 'Hop đứt trên đường đi'],
    ['nslookup', 'DNS ra IP'],
    ['arp -a', 'MAC của gateway'],
  ]
  return (
    <ul className="mt-5 space-y-2">
      {commands.map(([command, note]) => (
        <li key={command} className="flex flex-col gap-1 bg-card px-4 py-3 sm:flex-row sm:items-baseline sm:justify-between">
          <span className="font-mono text-sm">{command}</span>
          <span className="text-sm text-mute">{note}</span>
        </li>
      ))}
    </ul>
  )
}

function TsOnePc() {
  return (
    <StepList
      steps={[
        { label: 'Cáp / link', sub: 'Đèn cổng, NIC, cáp', tone: 'card' },
        { label: 'VLAN', sub: 'Access đúng VLAN?', tone: 'lilac' },
        { label: 'IP / mask', sub: 'Có IP thật, không APIPA', tone: 'card' },
        { label: 'Gateway', sub: 'Ping được default gateway', tone: 'usable' },
        { label: 'DNS', sub: 'Mở được tên miền', tone: 'peach' },
      ]}
    />
  )
}

function TsDns() {
  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      <div className="bg-usable px-4 py-4">
        <p className="text-sm text-mute">Đã thông</p>
        <p className="mt-2 font-semibold">ping 8.8.8.8</p>
        <p className="mt-2 text-sm">Gateway và đường IP ổn</p>
      </div>
      <div className="bg-network px-4 py-4">
        <p className="text-sm text-mute">Đang lỗi</p>
        <p className="mt-2 font-semibold">google.com</p>
        <p className="mt-2 text-sm">Nghi DNS · chạy nslookup</p>
      </div>
    </div>
  )
}

function CommonPorts() {
  const ports = [
    ['22', 'SSH', 'CLI mã hóa'],
    ['53', 'DNS', 'UDP query · TCP zone'],
    ['67/68', 'DHCP', 'Server 67 · client 68'],
    ['80', 'HTTP', 'Web không TLS'],
    ['443', 'HTTPS', 'Web + TLS'],
  ]
  return (
    <ul className="mt-5 divide-y divide-line">
      {ports.map(([port, name, note]) => (
        <li key={port} className="flex items-baseline justify-between gap-4 py-3">
          <span className="serif text-2xl tabular-nums">{port}</span>
          <span className="flex-1">
            <span className="font-semibold">{name}</span>
            <span className="mt-1 block text-sm text-mute">{note}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

function AnswerMethod() {
  return (
    <StepList
      steps={[
        { label: 'Nói ngắn', sub: 'Một câu định nghĩa hoặc kết luận', tone: 'usable' },
        { label: 'Nêu lệnh', sub: 'Lệnh chứng minh trên host hoặc thiết bị', tone: 'lilac' },
        { label: 'Bước tiếp theo', sub: 'Khoanh vùng, ticket, hỏi senior', tone: 'card' },
      ]}
    />
  )
}

function MacIp() {
  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      <div className="bg-lilac px-4 py-4">
        <p className="text-sm text-mute">L2 · LAN</p>
        <p className="mt-2 font-semibold">MAC</p>
        <p className="mt-2 text-sm">Switch chuyển frame trong cùng VLAN</p>
      </div>
      <div className="bg-usable px-4 py-4">
        <p className="text-sm text-mute">L3 · end-to-end</p>
        <p className="mt-2 font-semibold">IP</p>
        <p className="mt-2 text-sm">Khác subnet thì gửi ra gateway</p>
      </div>
    </div>
  )
}

function GwWrong() {
  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      <div className="bg-usable px-4 py-4">
        <p className="text-sm text-mute">Cùng subnet</p>
        <p className="mt-2 font-semibold">Ping vẫn được</p>
        <p className="mt-2 text-sm">Không cần gateway</p>
      </div>
      <div className="bg-network px-4 py-4">
        <p className="text-sm text-mute">Khác subnet / Internet</p>
        <p className="mt-2 font-semibold">Ping thất bại</p>
        <p className="mt-2 text-sm">Gói ra ngoài đi sai next-hop</p>
      </div>
    </div>
  )
}

function TsNoInet() {
  return (
    <StepList
      steps={[
        { label: 'Ping gateway OK', sub: 'LAN local đã thông', tone: 'usable' },
        { label: 'DNS', sub: 'nslookup nếu ping IP được', tone: 'card' },
        { label: 'Default route', sub: 'show ip route · 0.0.0.0/0', tone: 'lilac' },
        { label: 'NAT', sub: 'show ip nat translations', tone: 'card' },
        { label: 'ACL / firewall', sub: 'Có thể chặn đường ra', tone: 'peach' },
      ]}
    />
  )
}

function NatWhy() {
  return (
    <div className="mt-5 space-y-2">
      <div className="bg-card px-4 py-3">
        <p className="font-semibold">LAN dùng IP private</p>
        <p className="mt-1 font-mono text-sm">192.168.10.20</p>
      </div>
      <div className="bg-usable px-4 py-3">
        <p className="font-semibold">NAT / PAT đổi sang IP public</p>
        <p className="mt-1 font-mono text-sm">203.0.113.10</p>
      </div>
      <div className="bg-network px-4 py-3">
        <p className="font-semibold">Internet không route IP private</p>
        <p className="mt-1 text-sm text-mute">Thiếu default route thì NAT cũng không ra WAN</p>
      </div>
    </div>
  )
}

function TsScope() {
  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      <div className="bg-lilac px-4 py-4">
        <p className="text-sm text-mute">Một máy</p>
        <p className="mt-2 font-semibold">Host · cáp · cổng · VLAN access</p>
        <p className="mt-2 font-mono text-sm">ipconfig /all</p>
      </div>
      <div className="bg-network px-4 py-4">
        <p className="text-sm text-mute">Cả phòng</p>
        <p className="mt-2 font-semibold">Switch · uplink · DHCP · gateway</p>
        <p className="mt-2 font-mono text-sm">show vlan brief</p>
      </div>
    </div>
  )
}

export function InterviewFresherVisual({ id }: { id: InterviewVisualId }) {
  switch (id) {
    case 'arp-path':
      return <ArpPath />
    case 'url-path':
      return <UrlPath />
    case 'device-roles':
      return <DeviceRoles />
    case 'domain-split':
      return <DomainSplit />
    case 'same-subnet':
      return <SameSubnet />
    case 'host-cli':
      return <HostCli />
    case 'ts-one-pc':
      return <TsOnePc />
    case 'ts-dns':
      return <TsDns />
    case 'common-ports':
      return <CommonPorts />
    case 'answer-method':
      return <AnswerMethod />
    case 'mac-ip':
      return <MacIp />
    case 'gw-wrong':
      return <GwWrong />
    case 'ts-no-inet':
      return <TsNoInet />
    case 'nat-why':
      return <NatWhy />
    case 'ts-scope':
      return <TsScope />
    default:
      return null
  }
}
