export type FoundationSectionId =
  | 'osi'
  | 'tcp-udp'
  | 'encap'
  | 'lan'
  | 'addr'
  | 'wlan'

export type OsiLayer = {
  number: 1 | 2 | 3 | 4 | 5 | 6 | 7
  name: string
  pdu: string
  tcpip: string
  role: string
  devices: string[]
  examples: string[]
}

export type CompareRow = {
  label: string
  tcp: string
  udp: string
}

export type TransportService = {
  name: string
  port: string
  note: string
}

export type EncapStep = {
  layer: string
  pdu: string
  add: string
  address: string
}

export const OSI_LAYERS: OsiLayer[] = [
  {
    number: 7,
    name: 'Application',
    pdu: 'Data',
    tcpip: 'Application',
    role: 'Giao tiếp với ứng dụng người dùng.',
    devices: ['PC', 'Server', 'Proxy'],
    examples: ['HTTP', 'HTTPS', 'DNS', 'DHCP', 'SSH'],
  },
  {
    number: 6,
    name: 'Presentation',
    pdu: 'Data',
    tcpip: 'Application',
    role: 'Định dạng, mã hóa, nén dữ liệu.',
    devices: ['Host', 'Server'],
    examples: ['TLS', 'JPEG', 'ASCII'],
  },
  {
    number: 5,
    name: 'Session',
    pdu: 'Data',
    tcpip: 'Application',
    role: 'Mở, giữ, đóng phiên giữa hai host.',
    devices: ['Host', 'Server'],
    examples: ['RPC', 'NetBIOS'],
  },
  {
    number: 4,
    name: 'Transport',
    pdu: 'Segment',
    tcpip: 'Transport',
    role: 'Giao nhận end-to-end theo port.',
    devices: ['Host', 'Firewall', 'L4 LB'],
    examples: ['TCP', 'UDP'],
  },
  {
    number: 3,
    name: 'Network',
    pdu: 'Packet',
    tcpip: 'Internet',
    role: 'Địa chỉ logic và định tuyến.',
    devices: ['Router', 'L3 switch'],
    examples: ['IP', 'ICMP', 'OSPF'],
  },
  {
    number: 2,
    name: 'Data Link',
    pdu: 'Frame',
    tcpip: 'Network Access',
    role: 'Địa chỉ MAC, VLAN, chuyển frame trong LAN.',
    devices: ['Switch', 'Bridge', 'WAP', 'NIC'],
    examples: ['Ethernet', '802.1Q', 'MAC'],
  },
  {
    number: 1,
    name: 'Physical',
    pdu: 'Bits',
    tcpip: 'Network Access',
    role: 'Tín hiệu trên cáp hoặc sóng.',
    devices: ['Hub', 'Repeater', 'Cable', 'NIC'],
    examples: ['Cáp đồng', 'Fiber', 'Radio'],
  },
]

export const TCP_UDP_ROWS: CompareRow[] = [
  { label: 'Kết nối', tcp: 'Connection-oriented', udp: 'Connectionless' },
  { label: 'Tin cậy', tcp: 'ACK, retransmission', udp: 'Best effort' },
  { label: 'Thứ tự', tcp: 'Có sequence', udp: 'Không đảm bảo' },
  { label: 'Handshake', tcp: 'SYN → SYN-ACK → ACK', udp: 'Không có' },
  { label: 'Header', tcp: '20 byte trở lên', udp: '8 byte' },
]

export const TCP_SERVICES: TransportService[] = [
  { name: 'FTP', port: '21', note: 'Truyền file' },
  { name: 'SSH', port: '22', note: 'CLI mã hóa' },
  { name: 'Telnet', port: '23', note: 'CLI không mã hóa' },
  { name: 'SMTP', port: '25', note: 'Gửi mail' },
  { name: 'DNS', port: '53', note: 'Zone transfer' },
  { name: 'HTTP', port: '80', note: 'Web' },
  { name: 'HTTPS', port: '443', note: 'Web TLS' },
  { name: 'BGP', port: '179', note: 'Định tuyến ngoài' },
]

export const UDP_SERVICES: TransportService[] = [
  { name: 'DNS', port: '53', note: 'Query thường ngày' },
  { name: 'DHCP', port: '67/68', note: 'Cấp IP' },
  { name: 'TFTP', port: '69', note: 'Truyền file nhẹ' },
  { name: 'NTP', port: '123', note: 'Đồng bộ giờ' },
  { name: 'SNMP', port: '161', note: 'Giám sát' },
  { name: 'Syslog', port: '514', note: 'Gửi log' },
  { name: 'RADIUS', port: '1812', note: 'AAA' },
  { name: 'RTP', port: 'động', note: 'VoIP media' },
]

export const ENCAP_STEPS: EncapStep[] = [
  { layer: 'L7–L5 Application', pdu: 'Data', add: 'Payload ứng dụng', address: '—' },
  { layer: 'L4 Transport', pdu: 'Segment', add: 'TCP/UDP header', address: 'Port' },
  { layer: 'L3 Network', pdu: 'Packet', add: 'IP header', address: 'IP' },
  { layer: 'L2 Data Link', pdu: 'Frame', add: 'Ethernet header + trailer', address: 'MAC' },
  { layer: 'L1 Physical', pdu: 'Bits', add: 'Tín hiệu', address: '—' },
]

export const FOUNDATION_SECTIONS: { id: FoundationSectionId; label: string }[] = [
  { id: 'osi', label: 'OSI vs TCP/IP' },
  { id: 'tcp-udp', label: 'TCP vs UDP' },
  { id: 'encap', label: 'Encapsulation' },
  { id: 'lan', label: 'LAN · cáp' },
  { id: 'addr', label: 'IPv4 · IPv6' },
  { id: 'wlan', label: 'Wi-Fi · ảo hóa' },
]

export const NETWORK_GEAR = [
  { name: 'Router', fact: 'Chuyển packet giữa các mạng. L3.' },
  { name: 'L2 switch', fact: 'Chuyển frame theo MAC trong LAN.' },
  { name: 'L3 switch', fact: 'Switch + routing giữa VLAN/subnet.' },
  { name: 'NGFW / IPS', fact: 'Lọc theo ứng dụng, user, chữ ký tấn công.' },
  { name: 'AP', fact: 'Phát Wi-Fi. Nối LAN bằng access hoặc trunk.' },
  { name: 'WLC', fact: 'Điều khiển nhiều AP: SSID, bảo mật, RF.' },
  { name: 'PoE', fact: 'Cấp điện trên cáp Ethernet cho AP, phone, camera.' },
]

export const TOPOLOGIES = [
  { name: 'Two-tier', fact: 'Access + collapsed core. Core và distribution gộp.' },
  { name: 'Three-tier', fact: 'Access → distribution → core.' },
  { name: 'Spine-leaf', fact: 'Mỗi leaf nối mọi spine. Leaf không nối leaf.' },
  { name: 'SOHO', fact: 'Một thiết bị: router, switch, AP, firewall.' },
  { name: 'WAN', fact: 'Nối các site: MPLS, Internet, VPN.' },
  { name: 'Cloud', fact: 'On-prem giữ LAN. Workload có thể nằm cloud.' },
]

export const CABLE_TYPES = [
  { name: 'Copper UTP', fact: 'Cat5e/Cat6. Tối đa khoảng **100 m**.' },
  { name: 'Multimode fiber', fact: 'Khoảng cách vừa. Core lớn hơn single-mode.' },
  { name: 'Single-mode fiber', fact: 'Đi xa. Dùng laser.' },
]

export const CABLE_ISSUES = [
  { name: 'Duplex mismatch', fact: 'Một đầu full, một đầu half. Late collision, chậm.' },
  { name: 'Speed mismatch', fact: 'Link down hoặc lỗi. Hai đầu phải cùng speed.' },
  { name: 'CRC / FCS', fact: 'Frame hỏng. Cáp, nhiễu, NIC, duplex.' },
  { name: 'Collision', fact: 'Half-duplex / hub. Full-duplex hiện đại gần như hết.' },
]

export const PRIVATE_IPV4 = [
  { range: '10.0.0.0/8', note: '10.0.0.0 – 10.255.255.255' },
  { range: '172.16.0.0/12', note: '172.16.0.0 – 172.31.255.255' },
  { range: '192.168.0.0/16', note: '192.168.0.0 – 192.168.255.255' },
]

export const IPV6_TYPES = [
  { name: 'GUA', fact: 'Global unicast. **2000::/3**. Ra Internet.' },
  { name: 'ULA', fact: 'Unique local. **FC00::/7**. Giống private IPv4.' },
  { name: 'Link-local', fact: '**FE80::/10**. Bắt buộc trên interface IPv6.' },
  { name: 'Multicast', fact: '**FF00::/8**. IPv6 không dùng broadcast.' },
  { name: 'Anycast', fact: 'Một địa chỉ, nhiều node. Gói tới node gần nhất.' },
  { name: 'Loopback', fact: '**::1**. Unspecified là **::**.' },
]

export const CLIENT_COMMANDS = [
  { os: 'Windows', cmds: ['ipconfig /all', 'route print'] },
  { os: 'Linux', cmds: ['ip addr', 'ip route'] },
  { os: 'macOS', cmds: ['ifconfig', 'netstat -rn'] },
]

export const WLAN_FACTS = [
  { name: 'Kênh 2.4 GHz', fact: 'Không chồng: **1, 6, 11**.' },
  { name: 'SSID', fact: 'Tên mạng Wi-Fi. Client nhìn thấy SSID.' },
  { name: 'RF', fact: 'Sóng yếu, nhiễu, tường dày làm chậm và rớt.' },
  { name: 'Mã hóa', fact: 'WPA2 hoặc WPA3. Không dùng WEP.' },
  { name: 'AP local', fact: 'AP tự xử lý. Ít AP, không cần WLC.' },
  { name: 'AP lightweight', fact: 'AP nối **WLC** bằng CAPWAP. WLC đẩy SSID.' },
]

export const VIRT_FACTS = [
  { name: 'VM', fact: 'Nhiều máy ảo trên một hypervisor.' },
  { name: 'Container', fact: 'Nhẹ hơn VM. Chung kernel host.' },
  { name: 'VRF', fact: 'Nhiều bảng route trên một router. Tách tenant.' },
]
