export type InterviewTrack = 'fresher' | 'ccna'

export type InterviewTopicId =
  | 'arp'
  | 'packet'
  | 'devices'
  | 'lan-domains'
  | 'addr'
  | 'host-cli'
  | 'ports'
  | 'method'
  | 'osi'
  | 'tcp-udp'
  | 'subnetting'
  | 'vlan'
  | 'native-vlan'
  | 'routing'
  | 'ospf'
  | 'acl'
  | 'dhcp'
  | 'troubleshoot'
  | 'stp'
  | 'ipv6'
  | 'nat'
  | 'security'
  | 'automation'

export type InterviewVisualId =
  | 'arp-path'
  | 'url-path'
  | 'device-roles'
  | 'domain-split'
  | 'same-subnet'
  | 'host-cli'
  | 'ts-one-pc'
  | 'ts-dns'
  | 'common-ports'
  | 'answer-method'
  | 'mac-ip'
  | 'gw-wrong'
  | 'ts-no-inet'
  | 'nat-why'
  | 'ts-scope'
  | 'osi-map'
  | 'l2-l3'
  | 'tcp-udp'
  | 'handshake'
  | 'subnet-26'
  | 'prefix-31'
  | 'block-size'
  | 'vlan-ports'
  | 'vlan-route'
  | 'native-mismatch'
  | 'native-default'
  | 'route-order'
  | 'ad-table'
  | 'ospf-states'
  | 'ospf-dr'
  | 'ospf-check'
  | 'acl-types'
  | 'acl-place'
  | 'dhcp-dora'
  | 'dhcp-apipa'
  | 'ts-web'
  | 'ts-https'
  | 'stp-roles'
  | 'hsrp'
  | 'nat-types'
  | 'l2-security'
  | 'rest-crud'
  | 'ipv6-route'

export type InterviewTopic = {
  id: InterviewTopicId
  label: string
}

export type InterviewQuestion = {
  id: string
  track: InterviewTrack
  topic: InterviewTopicId
  question: string
  shortAnswer: string
  facts: string[]
  visual: InterviewVisualId
  commands?: string[]
}

export const INTERVIEW_TRACKS: { id: InterviewTrack | 'all'; label: string }[] = [
  { id: 'fresher', label: 'Fresher' },
  { id: 'ccna', label: 'CCNA' },
  { id: 'all', label: 'Tất cả' },
]

export const INTERVIEW_TOPICS: InterviewTopic[] = [
  { id: 'arp', label: 'ARP' },
  { id: 'packet', label: 'Đường đi gói' },
  { id: 'devices', label: 'Thiết bị' },
  { id: 'lan-domains', label: 'Domain' },
  { id: 'addr', label: 'MAC vs IP' },
  { id: 'host-cli', label: 'Lệnh máy user' },
  { id: 'ports', label: 'Port' },
  { id: 'method', label: 'Cách trả lời' },
  { id: 'osi', label: 'OSI vs TCP/IP' },
  { id: 'tcp-udp', label: 'TCP vs UDP' },
  { id: 'subnetting', label: 'Subnetting' },
  { id: 'vlan', label: 'VLAN' },
  { id: 'dhcp', label: 'DHCP' },
  { id: 'troubleshoot', label: 'Troubleshooting' },
  { id: 'native-vlan', label: 'Native VLAN' },
  { id: 'routing', label: 'Định tuyến' },
  { id: 'ospf', label: 'OSPF' },
  { id: 'acl', label: 'ACL' },
  { id: 'stp', label: 'STP' },
  { id: 'ipv6', label: 'IPv6' },
  { id: 'nat', label: 'NAT' },
  { id: 'security', label: 'Security' },
  { id: 'automation', label: 'Automation' },
]

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'arp-1',
    track: 'fresher',
    topic: 'arp',
    question: 'Host gửi gói. ARP lấy MAC của ai khi cùng subnet và khi khác subnet?',
    shortAnswer:
      'Cùng subnet: ARP **IP đích**. Khác subnet: ARP **default gateway**. Frame L2 luôn tới MAC next-hop.',
    facts: [
      'ARP map **IP → MAC** trong LAN. Thiếu entry thì gửi **ARP request** broadcast.',
      'Máy ở xa không lộ MAC trên LAN. Switch chỉ thấy MAC gateway.',
      'Sai gateway hoặc chưa học MAC gateway: ping IP nội bộ cùng subnet vẫn được, ra ngoài thì không.',
    ],
    visual: 'arp-path',
    commands: ['arp -a', 'ping 192.168.10.1', 'show ip arp'],
  },
  {
    id: 'packet-1',
    track: 'fresher',
    topic: 'packet',
    question: 'Gõ google.com thì chuyện gì xảy ra? Ping khác mở web thế nào?',
    shortAnswer:
      '**DNS** ra IP → **TCP handshake** → **TLS** → **HTTP**. Ping chỉ **ICMP**, không mở trang.',
    facts: [
      'Trình duyệt hỏi DNS trước. Có IP rồi mới mở TCP tới cổng **443** hoặc **80**.',
      'HTTPS thêm **TLS** trước HTTP. Ping thành công chưa chứng minh web mở được.',
      '**Traceroute** tăng TTL, xem từng hop. Dùng khi ping được nhưng đường đi bất thường.',
    ],
    visual: 'url-path',
    commands: ['nslookup google.com', 'ping google.com', 'tracert google.com'],
  },
  {
    id: 'devices-1',
    track: 'fresher',
    topic: 'devices',
    question: 'Hub, switch, router và L3 switch khác nhau thế nào?',
    shortAnswer:
      'Hub **L1** lặp bit. Switch **L2** theo MAC. Router **L3** giữa các mạng. L3 switch vừa switch vừa route VLAN.',
    facts: [
      '**Hub**: mọi cổng chung một collision domain, half-duplex.',
      '**Switch**: mỗi cổng một collision domain. Forward theo bảng MAC.',
      '**Router** tách broadcast domain. Mỗi interface là một mạng.',
      '**L3 switch** dùng **SVI** để route giữa VLAN, không cần router rời.',
    ],
    visual: 'device-roles',
    commands: ['show mac address-table', 'show ip interface brief', 'show ip route'],
  },
  {
    id: 'domain-1',
    track: 'fresher',
    topic: 'lan-domains',
    question: 'Collision domain khác broadcast domain thế nào?',
    shortAnswer:
      '**Collision**: nơi frame đụng nhau. **Broadcast**: nơi broadcast L2 đi tới.',
    facts: [
      'Hub: cả mạng **1 collision** và **1 broadcast**.',
      'Switch: mỗi cổng **1 collision**. Mỗi VLAN **1 broadcast**.',
      'Router: mỗi interface là biên **broadcast domain**.',
      'Full-duplex hiện đại gần như hết collision, nhưng câu hỏi miền vẫn hay gặp.',
    ],
    visual: 'domain-split',
  },
  {
    id: 'subnet-same-1',
    track: 'fresher',
    topic: 'subnetting',
    question:
      '192.168.10.10/24 và 192.168.10.200/24 cùng subnet không? Còn 192.168.11.10/24?',
    shortAnswer:
      'AND mask. Hai máy đầu cùng **192.168.10.0**. **192.168.11.10** khác subnet, cần gateway.',
    facts: [
      'Cùng network address thì ARP thẳng host đích.',
      'Khác subnet thì gửi ra **default gateway**.',
      'Mask sai làm host tưởng cùng hoặc khác subnet nhầm. Ping nội bộ lỗi dù IP nhìn “gần”.',
    ],
    visual: 'same-subnet',
    commands: ['ipconfig /all', 'ping 192.168.10.200', 'ping 192.168.11.10'],
  },
  {
    id: 'cli-1',
    track: 'fresher',
    topic: 'host-cli',
    question: 'Máy user mất mạng, bạn chạy lệnh nào trước?',
    shortAnswer:
      '**ipconfig /all** → **ping** gateway → **tracert** → **nslookup** → **arp -a**.',
    facts: [
      '**ipconfig /all**: IP, mask, gateway, DNS, DHCP, MAC.',
      '**ping** kiểm tra ICMP. **tracert** xem hop đứt ở đâu.',
      '**nslookup** kiểm tra DNS. **arp -a** xem đã học MAC gateway chưa.',
    ],
    visual: 'host-cli',
    commands: ['ipconfig /all', 'ping 192.168.10.1', 'tracert 8.8.8.8', 'nslookup google.com', 'arp -a'],
  },
  {
    id: 'ts-pc-1',
    track: 'fresher',
    topic: 'troubleshoot',
    question: 'Một PC không vào mạng. Kiểm tra theo thứ tự nào?',
    shortAnswer: '**Cáp / link → VLAN → IP/mask → gateway → DNS**.',
    facts: [
      'Đèn cổng, NIC disabled, cáp lỏng kiểm tra trước khi đụng IP.',
      '**169.254.x.x**: DHCP thất bại. Sai VLAN access cũng ra triệu chứng này.',
      'Một máy lỗi: host, cáp, cổng. Cả phòng lỗi: switch, VLAN, DHCP, uplink.',
    ],
    visual: 'ts-one-pc',
    commands: [
      'ipconfig /all',
      'ping 192.168.10.1',
      'show interfaces status',
      'show vlan brief',
    ],
  },
  {
    id: 'ts-dns-1',
    track: 'fresher',
    topic: 'troubleshoot',
    question: 'Ping 8.8.8.8 được nhưng mở google.com không được. Lỗi gì?',
    shortAnswer: 'Đường IP ổn. Nghi **DNS**.',
    facts: [
      'Ping IP được nghĩa là gateway và đường ra ngoài đã thông.',
      '**nslookup google.com** thất bại thì xác nhận DNS.',
      'Xem DNS server trong **ipconfig /all**. Đổi DNS xong thì ping lại bằng tên.',
    ],
    visual: 'ts-dns',
    commands: ['ping 8.8.8.8', 'nslookup google.com', 'ipconfig /all', 'ping google.com'],
  },
  {
    id: 'ports-1',
    track: 'fresher',
    topic: 'ports',
    question: 'Port 22, 53, 67/68, 80 và 443 dùng cho gì?',
    shortAnswer: 'SSH **22**, DNS **53**, DHCP **67/68**, HTTP **80**, HTTPS **443**.',
    facts: [
      'DNS query thường ngày dùng **UDP/53**. Zone transfer dùng **TCP/53**.',
      'DHCP: server **67**, client **68**.',
      'Ping dùng **ICMP**, không đi các port này. Mở web cần TCP/80 hoặc TCP/443.',
    ],
    visual: 'common-ports',
  },
  {
    id: 'method-1',
    track: 'fresher',
    topic: 'method',
    question: 'Trả lời câu phỏng vấn Network Engineer thế nào cho gọn?',
    shortAnswer:
      '**Nói ngắn** ý chính → **nêu lệnh** kiểm tra → **bước tiếp theo**. Không biết thì khoanh vùng.',
    facts: [
      'Mở đầu bằng định nghĩa một câu, rồi mới ví dụ.',
      'Case: triệu chứng → khoanh lớp → lệnh chứng minh.',
      'Ticket: ai báo, máy nào, giờ nào, triệu chứng, đã thử gì.',
      'Không chắc: thu thập **show**, hỏi senior, không đổi config production theo đoán.',
    ],
    visual: 'answer-method',
  },
  {
    id: 'addr-1',
    track: 'fresher',
    topic: 'addr',
    question: 'MAC khác IP thế nào? Khi nào cần gateway?',
    shortAnswer:
      '**MAC** là địa chỉ L2 trong LAN. **IP** là địa chỉ L3 end-to-end. Khác subnet thì cần **gateway**.',
    facts: [
      'Cùng subnet: host ARP MAC của máy đích, gửi frame thẳng.',
      'Khác subnet: host ARP MAC **default gateway**, IP đích vẫn là máy xa.',
      'Switch chuyển theo MAC. Router chuyển theo IP rồi viết lại MAC next-hop.',
    ],
    visual: 'mac-ip',
    commands: ['arp -a', 'ipconfig /all', 'ping 192.168.10.1'],
  },
  {
    id: 'gw-1',
    track: 'fresher',
    topic: 'troubleshoot',
    question: 'Default gateway sai thì triệu chứng gì?',
    shortAnswer:
      'Ping **cùng subnet** vẫn được. Ra **khác subnet** hoặc Internet thì thất bại.',
    facts: [
      'Host gửi gói ra ngoài tới gateway. Sai IP gateway thì ARP không ra đúng next-hop.',
      '**ipconfig /all**: đối chiếu gateway với subnet của máy.',
      'Ping máy cùng VLAN OK, ping 8.8.8.8 fail: nghi gateway, route, hoặc NAT.',
    ],
    visual: 'gw-wrong',
    commands: ['ipconfig /all', 'ping 192.168.10.20', 'ping 192.168.10.1', 'ping 8.8.8.8'],
  },
  {
    id: 'ts-inet-1',
    track: 'fresher',
    topic: 'troubleshoot',
    question: 'Ping default gateway được nhưng không ra Internet. Kiểm tra gì?',
    shortAnswer:
      'LAN local đã ổn. Tiếp: **DNS → default route → NAT → ACL/firewall**.',
    facts: [
      'Ping gateway OK: cáp, VLAN, IP/mask, gateway local ổn.',
      'Ping 8.8.8.8 được mà mở tên miền không được: **DNS**.',
      'Ping 8.8.8.8 cũng fail: thiếu default route, NAT, hoặc đường WAN.',
    ],
    visual: 'ts-no-inet',
    commands: [
      'ping 8.8.8.8',
      'nslookup google.com',
      'tracert 8.8.8.8',
      'show ip route',
      'show ip nat translations',
    ],
  },
  {
    id: 'nat-why-1',
    track: 'fresher',
    topic: 'nat',
    question: 'Vì sao LAN cần NAT để ra Internet?',
    shortAnswer:
      'IP private **không route** trên Internet. NAT đổi sang IP public, thường bằng **PAT**.',
    facts: [
      'Dải private: **10.0.0.0/8**, **172.16.0.0/12**, **192.168.0.0/16**.',
      'PAT cho nhiều host dùng chung một IP public bằng port.',
      'Thiếu default route thì NAT cũng không đưa gói ra WAN được.',
    ],
    visual: 'nat-why',
    commands: ['show ip nat translations', 'show ip route', 'ping 8.8.8.8'],
  },
  {
    id: 'ts-scope-1',
    track: 'fresher',
    topic: 'troubleshoot',
    question: 'Một máy mất mạng khác cả phòng mất mạng thế nào?',
    shortAnswer:
      '**Một máy**: host, cáp, cổng, VLAN access. **Cả phòng**: switch, uplink, DHCP, VLAN, gateway.',
    facts: [
      'Hỏi ngay: chỉ một user hay nhiều người cùng lúc.',
      'Một máy: **ipconfig /all**, đèn NIC, đổi cáp/cổng.',
      'Cả phòng: uplink switch, SVI/gateway, DHCP, nguồn điện, sự cố VLAN.',
    ],
    visual: 'ts-scope',
    commands: ['ipconfig /all', 'ping 192.168.10.1', 'show interfaces status', 'show vlan brief'],
  },
  {
    id: 'osi-1',
    track: 'fresher',
    topic: 'osi',
    question: 'OSI và TCP/IP khác nhau thế nào? Map các lớp ra sao?',
    shortAnswer: 'OSI **7 lớp**. TCP/IP **4 lớp**.',
    facts: [
      '**OSI**: Application, Presentation, Session, Transport, Network, Data Link, Physical.',
      '**TCP/IP**: Application, Transport, Internet, Network Access.',
      '**IP** ở Network / Internet. **TCP/UDP** ở Transport. **VLAN** ở L2.',
      'Encapsulation: data → segment → packet → frame → bit.',
    ],
    visual: 'osi-map',
  },
  {
    id: 'osi-2',
    track: 'fresher',
    topic: 'osi',
    question: 'VLAN thuộc lớp nào? Subnet thuộc lớp nào?',
    shortAnswer: '**VLAN** = broadcast domain **L2**. **Subnet** = biên địa chỉ **L3**.',
    facts: [
      'Cùng VLAN mới nhận broadcast L2 của nhau.',
      'Khác subnet thì cần **router** hoặc **SVI**.',
      '1 VLAN thường đi với 1 subnet, nhưng hai khái niệm không đồng nhất.',
    ],
    visual: 'l2-l3',
    commands: ['show vlan brief', 'show ip interface brief'],
  },
  {
    id: 'tcp-1',
    track: 'fresher',
    topic: 'tcp-udp',
    question: 'TCP khác UDP ở điểm nào? Khi nào dùng từng loại?',
    shortAnswer: '**TCP** tin cậy, có kết nối. **UDP** nhanh, không đảm bảo.',
    facts: [
      '**TCP**: handshake, sequence, ACK, retransmission. HTTP, HTTPS, SSH.',
      '**UDP**: datagram, không handshake. DNS, DHCP, VoIP.',
    ],
    visual: 'tcp-udp',
  },
  {
    id: 'tcp-2',
    track: 'fresher',
    topic: 'tcp-udp',
    question: 'Three-way handshake của TCP diễn ra thế nào? Cờ nào kết thúc phiên?',
    shortAnswer: '**SYN → SYN-ACK → ACK**. Đóng bằng **FIN** hoặc **RST**.',
    facts: [
      'Sau ACK: trạng thái **ESTABLISHED**.',
      'Đóng lịch sự: FIN, ACK, FIN, ACK.',
      'Cổng đóng thường trả **RST**. Ping ICMP khác TCP/443.',
    ],
    visual: 'handshake',
    commands: ['show tcp brief'],
  },
  {
    id: 'subnet-1',
    track: 'fresher',
    topic: 'subnetting',
    question: 'Với 192.168.10.77/26, network, broadcast, usable range và số host là gì?',
    shortAnswer: 'Network **.64**, broadcast **.127**, usable **.65–.126**, **62** host.',
    facts: [
      'Mask **255.255.255.192**, wildcard **0.0.0.63**.',
      'Block size = 256 − 192 = **64**. 77 nằm trong **64–127**.',
      'Usable = 2^6 − 2 = **62**.',
    ],
    visual: 'subnet-26',
  },
  {
    id: 'vlan-1',
    track: 'fresher',
    topic: 'vlan',
    question: 'Access port khác trunk port thế nào?',
    shortAnswer: '**Access**: 1 VLAN, untagged. **Trunk**: nhiều VLAN, **802.1Q**.',
    facts: [
      'Access gắn host vào một VLAN.',
      'Trunk gắn VLAN ID 12-bit vào frame.',
      '**Native VLAN** trên trunk gửi untagged.',
    ],
    visual: 'vlan-ports',
    commands: [
      'show interfaces switchport',
      'show interfaces trunk',
      'switchport mode access',
      'switchport access vlan 10',
      'switchport mode trunk',
    ],
  },
  {
    id: 'vlan-2',
    track: 'fresher',
    topic: 'vlan',
    question: 'Host VLAN 10 có nói chuyện trực tiếp với host VLAN 20 được không?',
    shortAnswer: '**Không**. Khác VLAN = khác broadcast domain L2. Cần routing.',
    facts: [
      'Switch chỉ forward trong cùng VLAN.',
      'Gói lên **default gateway**, rồi sang VLAN/subnet đích.',
      'Kiểm tra gateway, SVI, trunk allowed VLAN, route.',
    ],
    visual: 'vlan-route',
    commands: ['show vlan brief', 'show ip route', 'show interfaces trunk'],
  },
  {
    id: 'dhcp-1',
    track: 'fresher',
    topic: 'dhcp',
    question: 'DHCP DORA gồm những bước nào?',
    shortAnswer: '**Discover → Offer → Request → ACK**.',
    facts: [
      'Discover và Request thường là **broadcast**.',
      'Offer mang IP, mask, gateway, DNS, lease.',
      'Relay qua router: **ip helper-address**.',
    ],
    visual: 'dhcp-dora',
    commands: [
      'show ip dhcp binding',
      'show ip dhcp pool',
      'ip helper-address 10.1.1.10',
    ],
  },
  {
    id: 'dhcp-2',
    track: 'fresher',
    topic: 'dhcp',
    question: 'PC nhận APIPA 169.254.x.x thì nghĩ tới gì?',
    shortAnswer: 'DHCP thất bại. Client tự gán **169.254.0.0/16**.',
    facts: [
      'Kiểm tra VLAN access, trunk, helper, pool.',
      'Ping gateway sẽ thất bại vì sai subnet.',
    ],
    visual: 'dhcp-apipa',
    commands: [
      'show vlan brief',
      'show ip interface vlan 10',
      'show ip dhcp pool',
      'show ip dhcp binding',
    ],
  },
  {
    id: 'ts-1',
    track: 'fresher',
    topic: 'troubleshoot',
    question:
      'PC ping được default gateway nhưng không mở được website. Bạn kiểm tra theo thứ tự nào?',
    shortAnswer: 'Gateway đã thông. Tiếp: **DNS → route → ACL/NAT → TCP/443**.',
    facts: [
      'Ping gateway OK: VLAN, IP/mask, gateway local ổn.',
      'Ping 8.8.8.8 được, tên miền không được: **DNS**.',
      'Ping IP được, trình duyệt lỗi: TCP, proxy, HTTP.',
    ],
    visual: 'ts-web',
    commands: [
      'ping 8.8.8.8',
      'nslookup example.com',
      'tracert example.com',
      'show ip route',
      'show access-lists',
      'show ip nat translations',
    ],
  },
  {
    id: 'subnet-2',
    track: 'ccna',
    topic: 'subnetting',
    question: 'Vì sao /31 và /32 không dùng công thức 2^n − 2?',
    shortAnswer: '**/31** có 2 địa chỉ. **/32** có 1 địa chỉ. Không trừ 2.',
    facts: [
      '**/0–/30**: usable = 2^(32−prefix) − 2.',
      '**/31**: RFC 3021 dùng cả 2 địa chỉ cho point-to-point.',
      '**/32**: host route, một địa chỉ.',
    ],
    visual: 'prefix-31',
  },
  {
    id: 'subnet-3',
    track: 'fresher',
    topic: 'subnetting',
    question: 'Block size tính thế nào? 10.1.2.3/20 khác /26 ở octet nào?',
    shortAnswer: 'Block = **256 − mask octet**. **/20** interesting ở **octet 3**, block **16**.',
    facts: [
      'Octet interesting = octet đầu tiên mask không còn 255.',
      '**/26**: mask 255.255.255.192 → octet 4, block 64.',
      '**/20**: mask 255.255.240.0 → octet 3, block 16. Network **10.1.0.0**.',
    ],
    visual: 'block-size',
  },
  {
    id: 'native-1',
    track: 'ccna',
    topic: 'native-vlan',
    question: 'Native VLAN mismatch gây hậu quả gì?',
    shortAnswer: 'Frame **untagged** bị xếp nhầm VLAN. Có thể lộ traffic.',
    facts: [
      'SW1 native 10, SW2 native 99: frame VLAN 10 vào VLAN 99.',
      '**CDP** thường cảnh báo mismatch.',
      'Hai đầu trunk phải cùng native VLAN.',
    ],
    visual: 'native-mismatch',
    commands: ['show interfaces trunk', 'show cdp neighbors detail'],
  },
  {
    id: 'native-2',
    track: 'ccna',
    topic: 'native-vlan',
    question: 'Native VLAN mặc định trên Cisco là gì? Có nên để nguyên không?',
    shortAnswer: 'Mặc định **VLAN 1**. Nên đổi, hai đầu trunk phải khớp.',
    facts: [
      'VLAN 1 vừa là default access vừa là default native.',
      'Dùng native riêng, ví dụ **999**, không gán host vào đó.',
      'Allowed VLAN list cũng phải khớp.',
    ],
    visual: 'native-default',
    commands: [
      'switchport trunk native vlan 999',
      'switchport trunk allowed vlan 10,20,30',
      'show interfaces trunk',
    ],
  },
  {
    id: 'route-1',
    track: 'ccna',
    topic: 'routing',
    question: 'Router chọn route theo thứ tự nào?',
    shortAnswer: '**Longest prefix** → **AD thấp** → **metric thấp**.',
    facts: [
      '10.1.1.0/24 thắng 10.1.0.0/16 cho đích 10.1.1.8.',
      'AD chỉ so khi prefix length bằng nhau.',
      'Default route 0.0.0.0/0 chỉ thắng khi không có prefix cụ thể hơn.',
    ],
    visual: 'route-order',
    commands: ['show ip route', 'show ip route 10.1.1.8'],
  },
  {
    id: 'route-2',
    track: 'ccna',
    topic: 'routing',
    question: 'Administrative Distance của Connected, Static, eBGP, EIGRP, OSPF, RIP?',
    shortAnswer: 'Connected **0**, Static **1**, eBGP **20**, EIGRP **90**, OSPF **110**, RIP **120**.',
    facts: [
      'AD đo độ tin cậy nguồn route, không phải metric.',
      'Số nhỏ hơn được ưu tiên.',
      'EIGRP summary **5**, external EIGRP **170**, iBGP **200**.',
    ],
    visual: 'ad-table',
    commands: ['show ip route', 'show ip protocols'],
  },
  {
    id: 'ospf-1',
    track: 'ccna',
    topic: 'ospf',
    question: 'Các OSPF neighbor state theo thứ tự nào? Full nghĩa là gì?',
    shortAnswer: '**Down → Init → 2-Way → ExStart → Exchange → Loading → Full**.',
    facts: [
      '**Init**: nhận Hello, chưa thấy RID của mình.',
      '**2-Way**: hai bên thấy nhau. DR/BDR bầu ở đây trên broadcast.',
      '**Full**: LSDB đã đồng bộ.',
      'DROTHER với DROTHER dừng ở **2-Way**. Point-to-point không bầu DR.',
    ],
    visual: 'ospf-states',
    commands: ['show ip ospf neighbor', 'show ip ospf interface'],
  },
  {
    id: 'ospf-2',
    track: 'ccna',
    topic: 'ospf',
    question: 'DR và BDR được bầu thế nào? Priority 0 nghĩa là gì?',
    shortAnswer: '**Priority** cao hơn thắng. Hòa thì **Router ID** cao hơn. **Priority 0** không làm DR/BDR.',
    facts: [
      'Chỉ bầu trên mạng multi-access, không bầu trên point-to-point.',
      'Bầu cử **không preempt**.',
      'RID: router-id → loopback cao nhất → interface up cao nhất.',
    ],
    visual: 'ospf-dr',
    commands: [
      'show ip ospf neighbor',
      'show ip ospf interface GigabitEthernet0/0',
      'ip ospf priority 0',
      'router-id 1.1.1.1',
    ],
  },
  {
    id: 'ospf-3',
    track: 'ccna',
    topic: 'ospf',
    question: 'Hai router OSPF không lên neighbor. Kiểm tra những gì trước?',
    shortAnswer: 'Cùng subnet, area, Hello/Dead. Không passive. Không ACL chặn **224.0.0.5**.',
    facts: [
      'Hello phải cùng authentication và stub flag.',
      'Kẹt ExStart/Exchange: nghi **MTU mismatch**.',
      '2-Way giữa hai DROTHER trên Ethernet là bình thường.',
    ],
    visual: 'ospf-check',
    commands: [
      'show ip ospf neighbor',
      'show ip ospf interface',
      'show ip interface brief',
    ],
  },
  {
    id: 'acl-1',
    track: 'ccna',
    topic: 'acl',
    question: 'Standard ACL khác extended ACL thế nào?',
    shortAnswer: '**Standard** chỉ match source IP. **Extended** match source, dest, protocol, port.',
    facts: [
      'Standard: **1–99**, **1300–1999**. Extended: **100–199**, **2000–2699**.',
      'Wildcard: **0** = phải khớp, **1** = bỏ qua.',
      'Cuối ACL luôn có **implicit deny**.',
    ],
    visual: 'acl-types',
    commands: [
      'access-list 10 permit 192.168.10.0 0.0.0.255',
      'ip access-list extended WEB-IN',
      'show access-lists',
    ],
  },
  {
    id: 'acl-2',
    track: 'ccna',
    topic: 'acl',
    question: 'Đặt standard ACL và extended ACL ở đâu?',
    shortAnswer: 'Standard gần **destination**. Extended gần **source**.',
    facts: [
      'Standard chỉ nhìn source, đặt gần source sẽ chặn nhầm đích khác.',
      'Extended lọc được đích và cổng, drop sớm gần source.',
      '**in** = vào router. **out** = rời router.',
    ],
    visual: 'acl-place',
    commands: [
      'ip access-group WEB-IN in',
      'show ip interface GigabitEthernet0/0',
      'show access-lists',
    ],
  },
  {
    id: 'ts-2',
    track: 'ccna',
    topic: 'troubleshoot',
    question:
      'Ping gateway được, ping server cùng tổ chức theo IP được, nhưng HTTPS timeout. Khả năng cao là gì?',
    shortAnswer: 'Đường IP ổn. Nghi **ACL/firewall chặn TCP/443**, hoặc HTTPS không chạy.',
    facts: [
      'ICMP echo không chứng minh TCP/443 mở.',
      'Xem hit count trên **show access-lists**.',
      'Một PC lỗi: proxy hoặc host firewall. Mọi PC lỗi: ACL hoặc dịch vụ.',
    ],
    visual: 'ts-https',
    commands: ['show access-lists', 'show ip interface', 'telnet 10.1.20.10 443'],
  },
  {
    id: 'stp-1',
    track: 'ccna',
    topic: 'stp',
    question: 'Root bridge được bầu thế nào? PortFast dùng ở đâu?',
    shortAnswer: '**BID thấp nhất** làm root. **PortFast** chỉ cổng host, kèm BPDU Guard.',
    facts: [
      'BID = priority + MAC. Priority mặc định **32768**.',
      'Root port về root. Alternate là cổng dự phòng.',
      'PortFast trên uplink switch-switch dễ tạo loop.',
    ],
    visual: 'stp-roles',
    commands: ['show spanning-tree', 'spanning-tree portfast', 'spanning-tree bpduguard enable'],
  },
  {
    id: 'ipv6-1',
    track: 'ccna',
    topic: 'ipv6',
    question: 'Link-local IPv6 là dải nào? LAN thường dùng prefix bao nhiêu?',
    shortAnswer: 'Link-local **FE80::/10**. LAN thường **/64**.',
    facts: [
      'GUA **2000::/3**. ULA **FC00::/7**.',
      'IPv6 không dùng broadcast.',
      'Router cần **ipv6 unicast-routing** để forward.',
    ],
    visual: 'ipv6-route',
    commands: ['show ipv6 interface brief', 'ipv6 unicast-routing'],
  },
  {
    id: 'nat-1',
    track: 'ccna',
    topic: 'nat',
    question: 'PAT khác static NAT thế nào? Inside local và inside global là gì?',
    shortAnswer: '**PAT** nhiều host chung IP bằng port. Inside local là IP LAN, inside global là IP sau NAT.',
    facts: [
      'Static NAT map 1–1, hay dùng cho server.',
      'Cổng LAN: **ip nat inside**. Cổng WAN: **ip nat outside**.',
      'Thiếu default route thì NAT cũng không cứu được đường ra.',
    ],
    visual: 'nat-types',
    commands: ['show ip nat translations', 'show ip nat statistics'],
  },
  {
    id: 'sec-1',
    track: 'ccna',
    topic: 'security',
    question: 'Port security violation mặc định là gì? DHCP snooping trusted đặt ở đâu?',
    shortAnswer: 'Violation mặc định **shutdown**. Trusted đặt ở uplink/server, không đặt cổng host.',
    facts: [
      'Sticky học MAC rồi ghi vào config.',
      'DAI dựa bảng DHCP snooping.',
      'Quên trust uplink thì DHCP Offer bị drop.',
    ],
    visual: 'l2-security',
    commands: ['show port-security interface', 'ip dhcp snooping trust'],
  },
  {
    id: 'auto-1',
    track: 'ccna',
    topic: 'automation',
    question: 'REST CRUD map với HTTP verb nào? Northbound API khác southbound thế nào?',
    shortAnswer: 'GET đọc, POST tạo, PUT/PATCH sửa, DELETE xóa. Northbound lên app. Southbound xuống thiết bị.',
    facts: [
      'JSON dùng object, array, string, number, boolean, null.',
      'Ansible agentless, playbook YAML. Terraform giữ state.',
      'Controller tách control plane khỏi data plane.',
    ],
    visual: 'rest-crud',
  },
  {
    id: 'eigrp-1',
    track: 'ccna',
    topic: 'routing',
    question: 'EIGRP chọn đường dự phòng bằng DUAL thế nào? Feasible successor là gì?',
    shortAnswer:
      '**Successor** là đường tốt nhất hiện tại. **Feasible successor** là đường dự phòng đạt điều kiện: reported distance của nó nhỏ hơn feasible distance của ta.',
    facts: [
      'Reported distance: metric mà hàng xóm báo tới đích. Feasible distance: metric tốt nhất ta đang dùng tới đích đó.',
      'Đạt điều kiện feasibility thì mất successor cũng chuyển ngay sang feasible successor, không cần query — đây là khác biệt cốt lõi với OSPF phải tính lại.',
      'Không có đường khả thi thì router vào trạng thái **active**, gửi **query** hỏi hàng xóm và chờ **reply**.',
    ],
    visual: 'ad-table',
    commands: ['show ip eigrp topology', 'show ip eigrp neighbors', 'show ip route eigrp'],
  },
  {
    id: 'eigrp-2',
    track: 'ccna',
    topic: 'routing',
    question: 'Stuck-in-active (SIA) trong EIGRP là gì? Nguyên nhân và cách thu hẹp?',
    shortAnswer:
      'Router ở trạng thái **active** gửi query nhưng không nhận đủ **reply** trước khi hết active timer, route bị xóa và adjacency có thể reset.',
    facts: [
      'Nguyên nhân hay gặp: một router ở xa mất đường mà không trả lời query, hoặc link mang query/reply bị chặn.',
      'Xem prefix đang active bằng **show ip eigrp topology**, rồi kiểm tra các neighbor chưa reply.',
      'Thu hẹp bằng **stub routing** cho site lá chỉ có một đường lên: site lá không cần thay hàng xóm trả lời giúp toàn mạng, query dừng ở hub.',
    ],
    visual: 'ad-table',
    commands: ['show ip eigrp topology', 'show ip eigrp neighbors'],
  },
]
