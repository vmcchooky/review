import type { ReactNode } from 'react'
import { calculateSubnet } from '../lib/subnet'
import type { InterviewVisualId } from '../data/interview'
import { InterviewFresherVisual } from './InterviewFresherVisual'
import { SubnetBar } from './SubnetBar'
import { StudyVisual } from './StudyVisual'

const ink = 'var(--color-ink)'
const mute = 'var(--color-mute)'
const card = 'var(--color-card)'
const lilac = 'var(--color-lilac)'
const usable = 'var(--color-usable)'
const peach = 'var(--color-network)'

function Frame({
  title,
  children,
  height = 168,
}: {
  title: string
  children: ReactNode
  height?: number
}) {
  return (
    <figure className="mt-2 overflow-x-auto">
      <svg viewBox={`0 0 640 ${height}`} role="img" aria-label={title} className="h-auto w-full">
        {children}
      </svg>
    </figure>
  )
}

function Box({
  x,
  y,
  w,
  h,
  fill,
  label,
  sub,
}: {
  x: number
  y: number
  w: number
  h: number
  fill: string
  label: string
  sub?: string
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={fill} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 4 : h / 2 + 4)} textAnchor="middle" fill={ink} fontSize="12" fontFamily="Segoe UI, sans-serif">
        {label}
      </text>
      {sub ? (
        <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" fill={mute} fontSize="11" fontFamily="Segoe UI, sans-serif">
          {sub}
        </text>
      ) : null}
    </g>
  )
}

function OsiMap() {
  const osi = ['7 App', '6 Pres', '5 Sess', '4 Trans', '3 Net', '2 Data', '1 Phys']
  const tcp = [
    { y: 20, h: 58, label: 'Application' },
    { y: 80, h: 18, label: 'Transport' },
    { y: 100, h: 18, label: 'Internet' },
    { y: 120, h: 38, label: 'Network Access' },
  ]
  return (
    <Frame title="Map OSI sang TCP/IP" height={170}>
      <text x="20" y="14" fill={mute} fontSize="11">OSI</text>
      <text x="250" y="14" fill={mute} fontSize="11">TCP/IP</text>
      {osi.map((label, index) => (
        <Box key={label} x={20} y={20 + index * 20} w={180} h={18} fill={index >= 4 ? lilac : card} label={label} />
      ))}
      {tcp.map((row) => (
        <Box key={row.label} x={250} y={row.y} w={200} h={row.h} fill={usable} label={row.label} />
      ))}
      <text x="470" y="52" fill={ink} fontSize="12">App–Sess gộp</text>
      <text x="470" y="140" fill={ink} fontSize="12">L2 + L1 gộp</text>
    </Frame>
  )
}

function L2L3() {
  return (
    <Frame title="VLAN L2 và subnet L3" height={150}>
      <Box x={20} y={30} w={180} h={70} fill={lilac} label="VLAN 10" sub="broadcast domain L2" />
      <Box x={230} y={30} w={180} h={70} fill={usable} label="Subnet 10.1.10.0/24" sub="biên địa chỉ L3" />
      <Box x={440} y={30} w={180} h={70} fill={peach} label="Router / SVI" sub="nối hai VLAN" />
    </Frame>
  )
}

function TcpUdp() {
  return (
    <Frame title="TCP so với UDP" height={160}>
      <Box x={20} y={24} w={280} h={110} fill={usable} label="TCP" sub="SYN handshake · ACK · thứ tự" />
      <Box x={340} y={24} w={280} h={110} fill={card} label="UDP" sub="datagram · DNS · DHCP · VoIP" />
    </Frame>
  )
}

function Handshake() {
  return (
    <Frame title="TCP three-way handshake" height={170}>
      <text x="80" y="24" fill={ink} fontSize="13">Client</text>
      <text x="500" y="24" fill={ink} fontSize="13">Server</text>
      <line x1="100" y1="36" x2="100" y2="150" stroke={ink} />
      <line x1="520" y1="36" x2="520" y2="150" stroke={ink} />
      <line x1="100" y1="60" x2="520" y2="60" stroke={ink} />
      <text x="310" y="54" textAnchor="middle" fill={ink} fontSize="12">SYN</text>
      <line x1="520" y1="95" x2="100" y2="95" stroke={ink} />
      <text x="310" y="89" textAnchor="middle" fill={ink} fontSize="12">SYN-ACK</text>
      <line x1="100" y1="130" x2="520" y2="130" stroke={ink} />
      <text x="310" y="124" textAnchor="middle" fill={ink} fontSize="12">ACK → ESTABLISHED</text>
    </Frame>
  )
}

function Prefix31() {
  return (
    <Frame title="/30 so với /31 và /32" height={150}>
      <Box x={20} y={28} w={190} h={90} fill={usable} label="/30" sub="2 host · trừ 2" />
      <Box x={225} y={28} w={190} h={90} fill={peach} label="/31" sub="2 địa chỉ · RFC 3021" />
      <Box x={430} y={28} w={190} h={90} fill={lilac} label="/32" sub="1 host route" />
    </Frame>
  )
}

function BlockSize() {
  return (
    <Frame title="Octet interesting của /20 và /26" height={160}>
      <text x="20" y="28" fill={mute} fontSize="12">/26 mask</text>
      {['255', '255', '255', '192'].map((octet, index) => (
        <Box key={`26-${octet}`} x={20 + index * 70} y={40} w={64} h={36} fill={index === 3 ? usable : card} label={octet} />
      ))}
      <text x="310" y="62" fill={ink} fontSize="12">block 64</text>
      <text x="20" y="104" fill={mute} fontSize="12">/20 mask</text>
      {['255', '255', '240', '0'].map((octet, index) => (
        <Box key={`20-${octet}`} x={20 + index * 70} y={116} w={64} h={36} fill={index === 2 ? usable : card} label={octet} />
      ))}
      <text x="310" y="138" fill={ink} fontSize="12">block 16 · octet 3</text>
    </Frame>
  )
}

function VlanPorts() {
  return (
    <Frame title="Access port và trunk port" height={160}>
      <Box x={20} y={40} w={90} h={50} fill={card} label="PC" />
      <Box x={140} y={40} w={140} h={50} fill={lilac} label="Access" sub="untagged VLAN 10" />
      <Box x={310} y={40} w={120} h={50} fill={usable} label="Switch" />
      <Box x={460} y={40} w={150} h={50} fill={peach} label="Trunk" sub="802.1Q tagged" />
    </Frame>
  )
}

function VlanRoute() {
  return (
    <Frame title="Hai VLAN cần router" height={160}>
      <Box x={20} y={40} w={140} h={60} fill={lilac} label="VLAN 10" />
      <Box x={250} y={40} w={140} h={60} fill={peach} label="Gateway" sub="L3" />
      <Box x={480} y={40} w={140} h={60} fill={usable} label="VLAN 20" />
      <text x="320" y="130" textAnchor="middle" fill={ink} fontSize="12">Khác VLAN không nói chuyện L2 trực tiếp</text>
    </Frame>
  )
}

function NativeMismatch() {
  return (
    <Frame title="Native VLAN mismatch" height={160}>
      <Box x={20} y={36} w={200} h={70} fill={lilac} label="SW1 native 10" sub="untagged" />
      <Box x={420} y={36} w={200} h={70} fill={peach} label="SW2 native 99" sub="nhận vào VLAN 99" />
      <text x="320" y="76" textAnchor="middle" fill={ink} fontSize="12">frame lệch VLAN</text>
    </Frame>
  )
}

function NativeDefault() {
  return (
    <Frame title="Đổi native VLAN khỏi VLAN 1" height={140}>
      <Box x={40} y={36} w={240} h={70} fill={peach} label="Mặc định VLAN 1" />
      <Box x={360} y={36} w={240} h={70} fill={usable} label="Native 999 hai đầu" />
    </Frame>
  )
}

function RouteOrder() {
  return (
    <Frame title="Thứ tự chọn route" height={170}>
      <Box x={40} y={20} w={560} h={36} fill={usable} label="1  Longest prefix match" />
      <Box x={40} y={66} w={560} h={36} fill={lilac} label="2  Administrative Distance thấp hơn" />
      <Box x={40} y={112} w={560} h={36} fill={card} label="3  Metric thấp hơn" />
    </Frame>
  )
}

function AdTable() {
  const rows = [
    ['Connected', '0'],
    ['Static', '1'],
    ['eBGP', '20'],
    ['EIGRP', '90'],
    ['OSPF', '110'],
    ['RIP', '120'],
  ]
  return (
    <ChipRow
      items={rows.map((row) => ({
        label: row[0],
        sub: `AD ${row[1]}`,
        fill: row[0] === 'OSPF' ? usable : card,
      }))}
    />
  )
}

function ChipRow({
  items,
}: {
  items: { label: string; sub?: string; fill: string }[]
}) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <div
          key={item.label}
          className="min-h-12 min-w-[88px] flex-1 px-3 py-2 text-center"
          style={{ background: item.fill }}
        >
          <p className="text-sm font-semibold">{item.label}</p>
          {item.sub ? <p className="text-xs text-mute">{item.sub}</p> : null}
        </div>
      ))}
    </div>
  )
}

function OspfStates() {
  const states = ['Down', 'Init', '2-Way', 'ExStart', 'Exchange', 'Loading', 'Full']
  return (
    <ChipRow
      items={states.map((state) => ({
        label: state,
        fill: state === 'Full' ? usable : state === '2-Way' ? peach : card,
      }))}
    />
  )
}

function OspfDr() {
  return (
    <Frame title="Bầu DR/BDR" height={150}>
      <Box x={30} y={30} w={180} h={80} fill={usable} label="1 Priority" sub="cao hơn thắng" />
      <Box x={230} y={30} w={180} h={80} fill={lilac} label="2 Router ID" sub="cao hơn thắng" />
      <Box x={430} y={30} w={180} h={80} fill={peach} label="Priority 0" sub="không làm DR/BDR" />
    </Frame>
  )
}

function OspfCheck() {
  const items = ['Subnet', 'Area', 'Hello/Dead', 'Auth', 'MTU', '224.0.0.5']
  return <ChipRow items={items.map((item) => ({ label: item, fill: card }))} />
}

function AclTypes() {
  return (
    <Frame title="Standard ACL và extended ACL" height={150}>
      <Box x={20} y={30} w={290} h={90} fill={card} label="Standard" sub="chỉ source IP" />
      <Box x={330} y={30} w={290} h={90} fill={usable} label="Extended" sub="source · dest · protocol · port" />
    </Frame>
  )
}

function AclPlace() {
  return (
    <Frame title="Vị trí đặt ACL" height={160}>
      <Box x={20} y={40} w={120} h={50} fill={card} label="Source" />
      <Box x={180} y={40} w={140} h={50} fill={usable} label="Extended" sub="gần source" />
      <Box x={360} y={40} w={120} h={50} fill={lilac} label="Path" />
      <Box x={500} y={40} w={120} h={50} fill={peach} label="Dest" />
      <text x="320" y="124" textAnchor="middle" fill={ink} fontSize="12">Standard đặt gần destination</text>
    </Frame>
  )
}

function DhcpDora() {
  const steps = [
    ['Discover', 'Client broadcast'],
    ['Offer', 'Server gửi IP'],
    ['Request', 'Client chọn'],
    ['ACK', 'Server xác nhận'],
  ]
  return (
    <ChipRow
      items={steps.map((step, index) => ({
        label: step[0],
        sub: step[1],
        fill: index % 2 === 0 ? lilac : usable,
      }))}
    />
  )
}

function DhcpApipa() {
  return (
    <Frame title="APIPA khi DHCP thất bại" height={140}>
      <Box x={40} y={36} w={250} h={70} fill={peach} label="169.254.0.0/16" sub="Windows tự gán" />
      <Box x={350} y={36} w={250} h={70} fill={card} label="DHCP Offer/ACK" sub="không nhận được" />
    </Frame>
  )
}

function TsWeb() {
  const steps = ['Ping GW OK', 'DNS', 'Route', 'ACL/NAT', 'TCP/443']
  return (
    <ChipRow
      items={steps.map((step, index) => ({
        label: step,
        fill: index === 0 ? usable : card,
      }))}
    />
  )
}

function TsHttps() {
  return (
    <Frame title="ICMP được nhưng HTTPS timeout" height={140}>
      <Box x={40} y={36} w={250} h={70} fill={usable} label="Ping IP OK" sub="L3 thông" />
      <Box x={350} y={36} w={250} h={70} fill={peach} label="TCP/443 timeout" sub="ACL hoặc dịch vụ" />
    </Frame>
  )
}

function Subnet26() {
  const result = calculateSubnet('192.168.10.77/26')
  if (!result.ok) return null
  return <SubnetBar result={result} />
}

export function InterviewVisual({ id }: { id: InterviewVisualId }) {
  switch (id) {
    case 'arp-path':
    case 'url-path':
    case 'device-roles':
    case 'domain-split':
    case 'same-subnet':
    case 'host-cli':
    case 'ts-one-pc':
    case 'ts-dns':
    case 'common-ports':
    case 'answer-method':
    case 'mac-ip':
    case 'gw-wrong':
    case 'ts-no-inet':
    case 'nat-why':
    case 'ts-scope':
      return <InterviewFresherVisual id={id} />
    case 'osi-map':
      return <OsiMap />
    case 'l2-l3':
      return <L2L3 />
    case 'tcp-udp':
      return <TcpUdp />
    case 'handshake':
      return <Handshake />
    case 'subnet-26':
      return <Subnet26 />
    case 'prefix-31':
      return <Prefix31 />
    case 'block-size':
      return <BlockSize />
    case 'vlan-ports':
      return <VlanPorts />
    case 'vlan-route':
      return <VlanRoute />
    case 'native-mismatch':
      return <NativeMismatch />
    case 'native-default':
      return <NativeDefault />
    case 'route-order':
      return <RouteOrder />
    case 'ad-table':
      return <AdTable />
    case 'ospf-states':
      return <OspfStates />
    case 'ospf-dr':
      return <OspfDr />
    case 'ospf-check':
      return <OspfCheck />
    case 'acl-types':
      return <AclTypes />
    case 'acl-place':
      return <AclPlace />
    case 'dhcp-dora':
      return <DhcpDora />
    case 'dhcp-apipa':
      return <DhcpApipa />
    case 'ts-web':
      return <TsWeb />
    case 'ts-https':
      return <TsHttps />
    case 'stp-roles':
    case 'hsrp':
    case 'nat-types':
    case 'l2-security':
    case 'rest-crud':
    case 'ipv6-route':
      return <StudyVisual id={id} />
    default:
      return null
  }
}
