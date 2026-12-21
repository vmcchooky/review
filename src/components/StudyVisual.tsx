import type { StudyVisualId } from '../data/studyTopics'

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
    <div className="mt-5 grid gap-2 [grid-template-columns:repeat(auto-fit,minmax(140px,1fr))]">
      {items.map((item) => (
        <div
          key={`${item.label}-${item.sub ?? ''}`}
          className={`min-h-16 px-4 py-3 text-center ${fill[item.tone ?? 'card']}`}
        >
          <p className="text-sm font-semibold">{item.label}</p>
          {item.sub ? <p className="mt-1 text-sm text-mute">{item.sub}</p> : null}
        </div>
      ))}
    </div>
  )
}

function Stack({
  rows,
}: {
  rows: { label: string; sub?: string; tone?: 'card' | 'usable' | 'lilac' | 'peach' }[]
}) {
  const fill = {
    card: 'bg-card',
    usable: 'bg-usable',
    lilac: 'bg-lilac',
    peach: 'bg-network',
  }

  return (
    <div className="mt-4 space-y-2">
      {rows.map((row) => (
        <div key={row.label} className={`px-3 py-3 ${fill[row.tone ?? 'card']}`}>
          <p className="font-semibold">{row.label}</p>
          {row.sub ? <p className="mt-1 text-sm text-mute">{row.sub}</p> : null}
        </div>
      ))}
    </div>
  )
}

export function StudyVisual({ id }: { id: StudyVisualId }) {
  switch (id) {
    case 'mac-flow':
      return (
        <ChipRow
          items={[
            { label: 'Học source MAC', sub: 'ghi cổng vào', tone: 'lilac' },
            { label: 'Dest đã biết', sub: 'chuyển đúng cổng', tone: 'usable' },
            { label: 'Unknown / broadcast', sub: 'flood', tone: 'peach' },
          ]}
        />
      )
    case 'vlan-ports':
      return (
        <ChipRow
          items={[
            { label: 'Access', sub: '1 VLAN · untagged', tone: 'lilac' },
            { label: 'Trunk', sub: 'nhiều VLAN · 802.1Q', tone: 'usable' },
            { label: 'Native', sub: 'untagged trên trunk', tone: 'peach' },
          ]}
        />
      )
    case 'vlan-route':
      return (
        <ChipRow
          items={[
            { label: 'VLAN 10', sub: 'L2', tone: 'lilac' },
            { label: 'Gateway / SVI', sub: 'L3', tone: 'peach' },
            { label: 'VLAN 20', sub: 'L2', tone: 'usable' },
          ]}
        />
      )
    case 'native-mismatch':
      return (
        <ChipRow
          items={[
            { label: 'SW1 native 10', sub: 'gửi untagged', tone: 'lilac' },
            { label: 'SW2 native 99', sub: 'nhận vào VLAN 99', tone: 'peach' },
          ]}
        />
      )
    case 'stp-roles':
      return (
        <Stack
          rows={[
            { label: '1 · Root bridge', sub: 'BID thấp nhất · priority rồi MAC', tone: 'usable' },
            { label: '2 · Root port', sub: 'cost thấp nhất về root', tone: 'lilac' },
            { label: '3 · Designated', sub: '1 cổng forward mỗi segment', tone: 'card' },
            { label: '4 · Alternate', sub: 'dự phòng · discarding', tone: 'peach' },
          ]}
        />
      )
    case 'stp-guard':
      return (
        <ChipRow
          items={[
            { label: 'PortFast', sub: 'cổng host', tone: 'usable' },
            { label: 'BPDU Guard', sub: 'err-disable', tone: 'peach' },
            { label: 'Root Guard', sub: 'chặn root giả', tone: 'lilac' },
            { label: 'Loop Guard', sub: 'mất BPDU', tone: 'card' },
          ]}
        />
      )
    case 'etherchannel':
      return (
        <ChipRow
          items={[
            { label: 'LACP Active', sub: 'chủ động', tone: 'usable' },
            { label: 'LACP Passive', sub: 'chỉ trả lời', tone: 'lilac' },
            { label: 'On', sub: 'bundle tĩnh', tone: 'card' },
          ]}
        />
      )
    case 'wlan-arch':
      return (
        <ChipRow
          items={[
            { label: 'Client', tone: 'card' },
            { label: 'AP', sub: 'SSID · CAPWAP', tone: 'usable' },
            { label: 'WLC', sub: 'config tập trung', tone: 'lilac' },
            { label: 'LAN / VLAN', tone: 'peach' },
          ]}
        />
      )
    case 'route-order':
      return (
        <Stack
          rows={[
            { label: '1 · Longest prefix match', tone: 'usable' },
            { label: '2 · AD thấp hơn', tone: 'lilac' },
            { label: '3 · Metric thấp hơn', tone: 'card' },
          ]}
        />
      )
    case 'ad-table':
      return (
        <ChipRow
          items={[
            { label: 'Connected', sub: 'AD 0', tone: 'usable' },
            { label: 'Static', sub: 'AD 1', tone: 'lilac' },
            { label: 'eBGP', sub: 'AD 20', tone: 'card' },
            { label: 'EIGRP', sub: 'AD 90', tone: 'card' },
            { label: 'OSPF', sub: 'AD 110', tone: 'peach' },
            { label: 'RIP', sub: 'AD 120', tone: 'card' },
          ]}
        />
      )
    case 'static-types':
      return (
        <ChipRow
          items={[
            { label: 'Network', sub: 'cả subnet', tone: 'usable' },
            { label: 'Host /32', sub: 'một IP', tone: 'lilac' },
            { label: 'Default /0', sub: '0.0.0.0/0', tone: 'peach' },
            { label: 'Floating', sub: 'AD cao hơn', tone: 'card' },
          ]}
        />
      )
    case 'ipv6-route':
      return (
        <ChipRow
          items={[
            { label: 'GUA', sub: '2000::/3', tone: 'usable' },
            { label: 'ULA', sub: 'FC00::/7', tone: 'lilac' },
            { label: 'Link-local', sub: 'FE80::/10', tone: 'peach' },
            { label: 'LAN', sub: '/64', tone: 'card' },
          ]}
        />
      )
    case 'hsrp':
      return (
        <ChipRow
          items={[
            { label: 'Host', sub: 'GW = VIP', tone: 'card' },
            { label: 'Active', sub: 'priority cao', tone: 'usable' },
            { label: 'Standby', sub: 'chờ failover', tone: 'lilac' },
            { label: 'VIP', sub: '10.1.10.1', tone: 'peach' },
          ]}
        />
      )
    case 'ospf-states':
      return (
        <ChipRow
          items={[
            { label: 'Down', tone: 'card' },
            { label: 'Init', tone: 'card' },
            { label: '2-Way', sub: 'bầu DR', tone: 'peach' },
            { label: 'ExStart', tone: 'card' },
            { label: 'Exchange', tone: 'card' },
            { label: 'Loading', tone: 'lilac' },
            { label: 'Full', sub: 'LSDB khớp', tone: 'usable' },
          ]}
        />
      )
    case 'ospf-dr':
      return (
        <ChipRow
          items={[
            { label: '1 Priority', sub: 'cao hơn thắng', tone: 'usable' },
            { label: '2 Router ID', sub: 'cao hơn thắng', tone: 'lilac' },
            { label: 'Priority 0', sub: 'không làm DR', tone: 'peach' },
          ]}
        />
      )
    case 'ospf-check':
      return (
        <ChipRow
          items={[
            { label: 'Subnet', tone: 'card' },
            { label: 'Area', tone: 'card' },
            { label: 'Hello/Dead', tone: 'card' },
            { label: 'Auth', tone: 'lilac' },
            { label: 'MTU', tone: 'peach' },
            { label: '224.0.0.5', tone: 'usable' },
          ]}
        />
      )
    case 'ospf-cost':
      return (
        <ChipRow
          items={[
            { label: 'Ref BW', sub: 'mặc định 100 Mbps', tone: 'lilac' },
            { label: '100M', sub: 'cost 1', tone: 'card' },
            { label: '1G', sub: 'cost 1 nếu chưa đổi ref', tone: 'peach' },
            { label: 'Cost thấp', sub: 'đường tốt hơn', tone: 'usable' },
          ]}
        />
      )
    case 'dhcp-dora':
      return (
        <ChipRow
          items={[
            { label: 'Discover', sub: 'client broadcast', tone: 'lilac' },
            { label: 'Offer', sub: 'server gửi IP', tone: 'usable' },
            { label: 'Request', sub: 'client chọn', tone: 'lilac' },
            { label: 'ACK', sub: 'server xác nhận', tone: 'usable' },
          ]}
        />
      )
    case 'dns-flow':
      return (
        <ChipRow
          items={[
            { label: 'Tên miền', sub: 'example.com', tone: 'card' },
            { label: 'DNS', sub: 'UDP/53', tone: 'usable' },
            { label: 'IP', sub: 'rồi mới TCP', tone: 'lilac' },
          ]}
        />
      )
    case 'nat-types':
      return (
        <ChipRow
          items={[
            { label: 'Inside local', sub: 'IP LAN', tone: 'card' },
            { label: 'Inside global', sub: 'IP sau NAT', tone: 'usable' },
            { label: 'Static', sub: '1–1', tone: 'lilac' },
            { label: 'PAT', sub: 'nhiều host · port', tone: 'peach' },
          ]}
        />
      )
    case 'syslog':
      return (
        <ChipRow
          items={[
            { label: '0 Emerg', tone: 'peach' },
            { label: '3 Error', tone: 'peach' },
            { label: '4 Warning', tone: 'lilac' },
            { label: '6 Info', tone: 'card' },
            { label: '7 Debug', tone: 'usable' },
          ]}
        />
      )
    case 'qos-phb':
      return (
        <ChipRow
          items={[
            { label: 'Classify', tone: 'card' },
            { label: 'Mark', sub: 'DSCP', tone: 'lilac' },
            { label: 'Queue', tone: 'usable' },
            { label: 'Police', sub: 'drop / remark', tone: 'peach' },
            { label: 'Shape', sub: 'làm chậm', tone: 'card' },
          ]}
        />
      )
    case 'acl-types':
      return (
        <ChipRow
          items={[
            { label: 'Standard', sub: 'chỉ source IP', tone: 'card' },
            { label: 'Extended', sub: 'src · dst · proto · port', tone: 'usable' },
            { label: 'Implicit deny', sub: 'cuối ACL', tone: 'peach' },
          ]}
        />
      )
    case 'acl-place':
      return (
        <ChipRow
          items={[
            { label: 'Source', tone: 'card' },
            { label: 'Extended', sub: 'gần source', tone: 'usable' },
            { label: 'Path', tone: 'lilac' },
            { label: 'Standard', sub: 'gần dest', tone: 'peach' },
          ]}
        />
      )
    case 'l2-security':
      return (
        <ChipRow
          items={[
            { label: 'Port security', sub: 'khóa MAC', tone: 'usable' },
            { label: 'DHCP snooping', sub: 'trusted uplink', tone: 'lilac' },
            { label: 'DAI', sub: 'chặn ARP giả', tone: 'peach' },
          ]}
        />
      )
    case 'aaa':
      return (
        <ChipRow
          items={[
            { label: 'Authentication', sub: 'bạn là ai', tone: 'usable' },
            { label: 'Authorization', sub: 'được làm gì', tone: 'lilac' },
            { label: 'Accounting', sub: 'đã làm gì', tone: 'card' },
          ]}
        />
      )
    case 'vpn':
      return (
        <ChipRow
          items={[
            { label: 'Site-to-site', sub: 'hai gateway', tone: 'usable' },
            { label: 'Remote access', sub: 'user VPN', tone: 'lilac' },
            { label: 'IPsec', sub: 'IKE + ESP', tone: 'peach' },
          ]}
        />
      )
    case 'ts-web':
      return (
        <ChipRow
          items={[
            { label: 'Ping GW OK', tone: 'usable' },
            { label: 'DNS', tone: 'card' },
            { label: 'Route', tone: 'card' },
            { label: 'ACL/NAT', tone: 'lilac' },
            { label: 'TCP/443', tone: 'peach' },
          ]}
        />
      )
    case 'ts-flow':
      return (
        <Stack
          rows={[
            { label: '1 · Cable / interface', tone: 'card' },
            { label: '2 · VLAN / trunk / STP', tone: 'lilac' },
            { label: '3 · IP / DHCP / gateway', tone: 'usable' },
            { label: '4 · Route / ACL / NAT / app', tone: 'peach' },
          ]}
        />
      )
    case 'sdn-planes':
      return (
        <Stack
          rows={[
            { label: 'Northbound API', sub: 'app → controller', tone: 'usable' },
            { label: 'Controller · control plane', tone: 'lilac' },
            { label: 'Southbound API', sub: 'controller → thiết bị', tone: 'peach' },
            { label: 'Data plane · underlay', sub: 'switch / router forward', tone: 'card' },
          ]}
        />
      )
    case 'rest-crud':
      return (
        <ChipRow
          items={[
            { label: 'GET', sub: 'Read', tone: 'usable' },
            { label: 'POST', sub: 'Create', tone: 'lilac' },
            { label: 'PUT/PATCH', sub: 'Update', tone: 'card' },
            { label: 'DELETE', sub: 'Delete', tone: 'peach' },
          ]}
        />
      )
    case 'json-shape':
      return (
        <ChipRow
          items={[
            { label: 'Object', sub: '{ key: value }', tone: 'usable' },
            { label: 'Array', sub: '[ item, item ]', tone: 'lilac' },
            { label: 'Scalar', sub: 'string · number · bool · null', tone: 'card' },
          ]}
        />
      )
    case 'cfg-tools':
      return (
        <ChipRow
          items={[
            { label: 'Ansible', sub: 'agentless · YAML', tone: 'usable' },
            { label: 'Terraform', sub: 'declarative · state', tone: 'lilac' },
            { label: 'AI ops', sub: 'gợi ý · người xác minh', tone: 'card' },
          ]}
        />
      )
    default:
      return null
  }
}
