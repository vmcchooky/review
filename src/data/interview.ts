export type InterviewTopicId =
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

export type InterviewTopic = {
  id: InterviewTopicId
  label: string
}

export type InterviewQuestion = {
  id: string
  topic: InterviewTopicId
  question: string
  shortAnswer: string
  explanation: string
  commands?: string[]
}

export const INTERVIEW_TOPICS: InterviewTopic[] = [
  { id: 'osi', label: 'OSI vs TCP/IP' },
  { id: 'tcp-udp', label: 'TCP vs UDP' },
  { id: 'subnetting', label: 'Subnetting' },
  { id: 'vlan', label: 'VLAN' },
  { id: 'native-vlan', label: 'Native VLAN' },
  { id: 'routing', label: 'Định tuyến' },
  { id: 'ospf', label: 'OSPF' },
  { id: 'acl', label: 'ACL' },
  { id: 'dhcp', label: 'DHCP' },
  { id: 'troubleshoot', label: 'Troubleshooting' },
]

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'osi-1',
    topic: 'osi',
    question: 'OSI và TCP/IP khác nhau thế nào? Map các lớp ra sao?',
    shortAnswer:
      'OSI có 7 lớp. TCP/IP thực tế dùng 4 lớp: Application, Transport, Internet, Network Access.',
    explanation:
      'OSI: 7 Application, 6 Presentation, 5 Session, 4 Transport, 3 Network, 2 Data Link, 1 Physical. TCP/IP gộp Application–Presentation–Session thành Application, và gộp Data Link–Physical thành Network Access. IP nằm ở Network/Internet. TCP và UDP nằm ở Transport. Ethernet và VLAN nằm ở Data Link / Network Access. Khi phỏng vấn, nói rõ encapsulation: data → segment → packet → frame → bit.',
  },
  {
    id: 'osi-2',
    topic: 'osi',
    question: 'VLAN thuộc lớp nào? Subnet thuộc lớp nào?',
    shortAnswer:
      'VLAN là broadcast domain lớp 2. Subnet là biên địa chỉ lớp 3.',
    explanation:
      'VLAN chia switch thành nhiều broadcast domain L2. Host cùng VLAN mới nhận broadcast của nhau nếu không có router. Subnet là dải địa chỉ IP: network, usable host, broadcast. Hai khái niệm thường đi cùng nhau (1 VLAN ≈ 1 subnet) nhưng không đồng nhất: VLAN không thay thế routing, và một subnet không tự tạo VLAN trên switch.',
    commands: ['show vlan brief', 'show ip interface brief'],
  },
  {
    id: 'tcp-1',
    topic: 'tcp-udp',
    question: 'TCP khác UDP ở điểm nào? Khi nào dùng từng loại?',
    shortAnswer:
      'TCP hướng kết nối, tin cậy, có thứ tự. UDP không kết nối, không đảm bảo, overhead thấp.',
    explanation:
      'TCP dùng three-way handshake SYN, SYN-ACK, ACK; có sequence number, ACK, retransmission, flow control và congestion control. Dùng cho HTTP/HTTPS, SSH, FTP. UDP gửi datagram, không handshake, không retransmission. Dùng cho DNS query, DHCP, VoIP, một số streaming. Mất gói UDP thì ứng dụng tự xử lý nếu cần.',
  },
  {
    id: 'tcp-2',
    topic: 'tcp-udp',
    question: 'Three-way handshake của TCP diễn ra thế nào? Cờ nào kết thúc phiên?',
    shortAnswer:
      'Client SYN → server SYN-ACK → client ACK. Kết thúc thường bằng FIN hoặc RST.',
    explanation:
      'Handshake thiết lập sequence number hai chiều. Sau ACK, kết nối ESTABLISHED. Đóng phiên lịch sự: FIN, ACK, FIN, ACK. RST đóng ngay khi lỗi hoặc bị từ chối. Nếu SYN tới cổng đóng, host thường trả RST. Đây là lý do ping được nhưng mở web thất bại: ICMP echo khác TCP/443.',
    commands: ['show tcp brief'],
  },
  {
    id: 'subnet-1',
    topic: 'subnetting',
    question: 'Với 192.168.10.77/26, network, broadcast, usable range và số host là gì?',
    shortAnswer:
      'Network 192.168.10.64, broadcast 192.168.10.127, usable 192.168.10.65–192.168.10.126, 62 host.',
    explanation:
      '/26 → mask 255.255.255.192, wildcard 0.0.0.63. Octet interesting là octet 4, block size = 256 − 192 = 64. Các block: 0, 64, 128, 192. 77 nằm trong 64–127. Usable = 2^6 − 2 = 62. First host .65, last host .126.',
  },
  {
    id: 'subnet-2',
    topic: 'subnetting',
    question: 'Vì sao /31 và /32 không dùng công thức 2^n − 2?',
    shortAnswer:
      '/31 có 2 địa chỉ, /32 có 1 địa chỉ. Không có dải host chuẩn để trừ network và broadcast.',
    explanation:
      'Với prefix /0–/30, địa chỉ đầu là network, địa chỉ cuối là broadcast, usable = 2^(32−prefix) − 2. /31 chỉ còn 2 địa chỉ: nếu trừ 2 thì còn 0 host, sai với liên kết point-to-point. RFC 3021 cho phép dùng cả hai địa chỉ /31. /32 là host route, một địa chỉ duy nhất. Khi tính, phải nêu rõ ngoại lệ, không trừ 2 một cách máy móc.',
  },
  {
    id: 'subnet-3',
    topic: 'subnetting',
    question: 'Block size tính thế nào? 10.1.2.3/20 khác /26 ở octet nào?',
    shortAnswer:
      'Block size = 256 − mask octet tại octet interesting. /20 interesting ở octet 3, block = 16.',
    explanation:
      'Octet interesting là octet đầu tiên mà mask không còn 255. /26 mask 255.255.255.192 → octet 4, block 64. /20 mask 255.255.240.0 → octet 3, block 16. Network của 10.1.2.3/20 là 10.1.0.0, broadcast 10.1.15.255. Không lấy block size ở octet 4 vì octet 4 của mask /20 bằng 0, cả octet đó thuộc phần host.',
  },
  {
    id: 'vlan-1',
    topic: 'vlan',
    question: 'Access port khác trunk port thế nào?',
    shortAnswer:
      'Access thuộc một VLAN, frame untagged. Trunk mang nhiều VLAN, dùng 802.1Q tag.',
    explanation:
      'Access port gắn host hoặc thiết bị cuối vào một VLAN. Frame đi vào/ra access thường không tag. Trunk nối switch–switch hoặc switch–router, gắn VLAN ID 12-bit vào frame 802.1Q. Native VLAN trên trunk là VLAN gửi untagged. Router-on-a-stick dùng subinterface và encapsulation dot1Q để định tuyến giữa VLAN.',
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
    topic: 'vlan',
    question: 'Host VLAN 10 có nói chuyện trực tiếp với host VLAN 20 được không?',
    shortAnswer:
      'Không. Khác VLAN là khác broadcast domain L2; cần router hoặc L3 switch để định tuyến.',
    explanation:
      'Switch chỉ forward trong cùng VLAN, trừ khi có SVI hoặc router. Hai host khác VLAN thường khác subnet. Gói phải lên default gateway, router tra bảng định tuyến, rồi đưa sang VLAN/subnet đích. Nếu ping cùng VLAN được mà khác VLAN không được, kiểm tra gateway, SVI, trunk allowed VLAN, và routing.',
    commands: ['show vlan brief', 'show ip route', 'show interfaces trunk'],
  },
  {
    id: 'native-1',
    topic: 'native-vlan',
    question: 'Native VLAN mismatch gây hậu quả gì?',
    shortAnswer:
      'Frame untagged của native VLAN bên này bị xếp vào native VLAN bên kia. Có thể lộ traffic giữa hai VLAN.',
    explanation:
      '802.1Q không tag native VLAN. Nếu SW1 native VLAN 10 còn SW2 native VLAN 99, frame VLAN 10 untagged tới SW2 sẽ vào VLAN 99. Broadcast và một phần traffic bị lệch VLAN. CDP thường cảnh báo native VLAN mismatch. Cách xử lý: hai đầu trunk cùng native VLAN, không dùng VLAN 1, và không để native VLAN trùng VLAN user.',
    commands: ['show interfaces trunk', 'show cdp neighbors detail'],
  },
  {
    id: 'native-2',
    topic: 'native-vlan',
    question: 'Native VLAN mặc định trên Cisco là gì? Có nên để nguyên không?',
    shortAnswer:
      'Mặc định VLAN 1. Nên đổi sang VLAN không dùng cho user, hai đầu trunk phải khớp.',
    explanation:
      'VLAN 1 vừa là default access VLAN vừa là default native VLAN, dễ bị lợi dụng. Thực tế: tạo native VLAN riêng, ví dụ 999, cấu hình switchport trunk native vlan 999 hai đầu, và không gán host vào VLAN đó. Allowed VLAN list cũng phải khớp để tránh VLAN bị prune một phía.',
    commands: [
      'switchport trunk native vlan 999',
      'switchport trunk allowed vlan 10,20,30',
      'show interfaces trunk',
    ],
  },
  {
    id: 'route-1',
    topic: 'routing',
    question: 'Router chọn route theo thứ tự nào?',
    shortAnswer:
      'Longest prefix match trước, rồi Administrative Distance thấp hơn, rồi metric thấp hơn.',
    explanation:
      'Khi nhiều route cùng chứa địa chỉ đích, router chọn prefix dài nhất. Ví dụ 10.1.1.0/24 thắng 10.1.0.0/16 cho đích 10.1.1.8. Nếu cùng prefix length, chọn AD thấp hơn. Nếu cùng AD, chọn metric thấp hơn của cùng routing protocol. Default route 0.0.0.0/0 chỉ thắng khi không có prefix cụ thể hơn.',
    commands: ['show ip route', 'show ip route 10.1.1.8'],
  },
  {
    id: 'route-2',
    topic: 'routing',
    question: 'Administrative Distance của Connected, Static, eBGP, EIGRP, OSPF, RIP?',
    shortAnswer:
      'Connected 0, Static 1, eBGP 20, EIGRP internal 90, OSPF 110, RIP 120.',
    explanation:
      'AD đo độ tin cậy nguồn route trên cùng một router, không phải metric. Số nhỏ hơn được ưu tiên. EIGRP summary là 5, external EIGRP là 170, iBGP là 200. AD chỉ so sánh khi prefix length bằng nhau. OSPF AD 110 nghĩa là static route cùng prefix sẽ thắng OSPF, trừ khi floating static tăng AD.',
    commands: ['show ip route', 'show ip protocols'],
  },
  {
    id: 'ospf-1',
    topic: 'ospf',
    question: 'Các OSPF neighbor state theo thứ tự nào? Full nghĩa là gì?',
    shortAnswer:
      'Down → Init → 2-Way → ExStart → Exchange → Loading → Full. Full là LSDB đã đồng bộ.',
    explanation:
      'Down: chưa nhận Hello. Init: nhận Hello nhưng chưa thấy Router ID của mình trong đó. 2-Way: hai bên thấy nhau; trên mạng broadcast, DR/BDR được bầu ở đây, DROTHER với DROTHER dừng ở 2-Way. ExStart: chọn master/slave và số thứ tự DD. Exchange: trao đổi Database Description. Loading: gửi LSR/LSU để lấy LSA còn thiếu. Full: adjacency hoàn tất. Point-to-point thường đi thẳng tới Full, không bầu DR/BDR.',
    commands: ['show ip ospf neighbor', 'show ip ospf interface'],
  },
  {
    id: 'ospf-2',
    topic: 'ospf',
    question: 'DR và BDR được bầu thế nào? Priority 0 nghĩa là gì?',
    shortAnswer:
      'Priority cao hơn thắng; hòa thì Router ID cao hơn thắng. Priority 0 không bao giờ làm DR/BDR.',
    explanation:
      'DR/BDR chỉ bầu trên mạng multi-access như Ethernet broadcast, không bầu trên point-to-point. Mục đích: giảm số adjacency full mesh. Mọi router Full với DR và BDR. Bầu cử không preempt: DR đang chạy không bị thay chỉ vì router mới có priority cao hơn. Router ID lấy từ router-id, nếu không thì IP loopback cao nhất, nếu không thì IP interface up cao nhất.',
    commands: [
      'show ip ospf neighbor',
      'show ip ospf interface GigabitEthernet0/0',
      'ip ospf priority 0',
      'router-id 1.1.1.1',
    ],
  },
  {
    id: 'ospf-3',
    topic: 'ospf',
    question: 'Hai router OSPF không lên neighbor. Kiểm tra những gì trước?',
    shortAnswer:
      'Cùng subnet, cùng area, Hello/Dead khớp, không passive, không ACL chặn multicast 224.0.0.5, MTU khớp nếu đã qua 2-Way.',
    explanation:
      'Hello phải cùng area, cùng authentication, cùng Hello/Dead interval, cùng stub flag. Interface không được passive nếu cần adjacency. Network type phải tương thích. Nếu kẹt ExStart/Exchange, nghi MTU mismatch. Kiểm tra show ip ospf neighbor, show ip ospf interface, và ACL trên đường OSPF. Neighbor 2-Way trên Ethernet có thể là bình thường giữa hai DROTHER.',
    commands: [
      'show ip ospf neighbor',
      'show ip ospf interface',
      'show ip interface brief',
      'debug ip ospf hello',
    ],
  },
  {
    id: 'acl-1',
    topic: 'acl',
    question: 'Standard ACL khác extended ACL thế nào?',
    shortAnswer:
      'Standard chỉ match source IP. Extended match source, destination, protocol và port.',
    explanation:
      'Standard ACL numbered 1–99 và 1300–1999. Extended 100–199 và 2000–2699. Named ACL dùng ip access-list standard hoặc extended. Wildcard mask: 0 nghĩa là bit phải khớp, 1 nghĩa là bỏ qua. Ví dụ host 192.0.2.10 dùng wildcard 0.0.0.0; subnet /24 dùng 0.0.0.255. Cuối ACL luôn có implicit deny.',
    commands: [
      'access-list 10 permit 192.168.10.0 0.0.0.255',
      'ip access-list extended WEB-IN',
      'show access-lists',
    ],
  },
  {
    id: 'acl-2',
    topic: 'acl',
    question: 'Đặt standard ACL và extended ACL ở đâu?',
    shortAnswer:
      'Standard đặt gần destination. Extended đặt gần source.',
    explanation:
      'Standard ACL chỉ nhìn source IP. Nếu đặt gần source, nó có thể chặn luôn traffic hợp lệ tới đích khác. Vì vậy đặt gần destination. Extended ACL lọc được đích và cổng, nên đặt gần source để drop sớm, tiết kiệm băng thông. Hướng in hoặc out tính theo interface của router: in là gói đi vào router, out là gói rời router.',
    commands: [
      'ip access-group WEB-IN in',
      'show ip interface GigabitEthernet0/0',
      'show access-lists',
    ],
  },
  {
    id: 'dhcp-1',
    topic: 'dhcp',
    question: 'DHCP DORA gồm những bước nào?',
    shortAnswer:
      'Discover, Offer, Request, Acknowledge.',
    explanation:
      'Client chưa có IP gửi DHCP Discover broadcast. Server trả Offer kèm IP, mask, gateway, DNS, lease. Client gửi Request, thường vẫn broadcast, để báo đã chọn offer nào. Server gửi ACK xác nhận. Nếu địa chỉ đã bị dùng, server có thể NAK. Trên router Cisco, DHCP relay dùng ip helper-address vì broadcast Discover không đi qua router.',
    commands: [
      'show ip dhcp binding',
      'show ip dhcp pool',
      'ip helper-address 10.1.1.10',
    ],
  },
  {
    id: 'dhcp-2',
    topic: 'dhcp',
    question: 'PC nhận APIPA 169.254.x.x thì nghĩ tới gì?',
    shortAnswer:
      'Client không nhận được DHCP Offer/ACK. Kiểm tra VLAN, helper, pool, và đường tới DHCP server.',
    explanation:
      'Windows tự gán 169.254.0.0/16 khi DHCP thất bại. Nguyên nhân thường gặp: sai VLAN access, trunk không allow VLAN, thiếu ip helper-address trên SVI/gateway, pool hết địa chỉ, hoặc ACL/DHCP snooping chặn. Ping gateway sẽ thất bại vì PC không cùng subnet với gateway thật.',
    commands: [
      'show vlan brief',
      'show ip interface vlan 10',
      'show ip dhcp pool',
      'show ip dhcp binding',
    ],
  },
  {
    id: 'ts-1',
    topic: 'troubleshoot',
    question:
      'PC ping được default gateway nhưng không mở được website. Bạn kiểm tra theo thứ tự nào?',
    shortAnswer:
      'L3 tới gateway đã thông. Tiếp theo kiểm tra DNS, route ra ngoài, ACL/NAT, rồi TCP/443 và HTTP.',
    explanation:
      'Ping gateway thành công nghĩa là access VLAN, IP/mask, và gateway local ổn. Mở web còn cần: DNS phân giải tên, default route hoặc route cụ thể ra Internet hoặc server, không bị ACL chặn 80/443, NAT nếu đi Internet, và dịch vụ web đang listen. Thử ping 8.8.8.8: nếu được mà ping tên miền không được thì DNS. Nếu IP public cũng không ping được thì routing, ACL hoặc NAT. Nếu ping IP được mà trình duyệt lỗi thì TCP, proxy, hoặc chứng chỉ/HTTP.',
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
    id: 'ts-2',
    topic: 'troubleshoot',
    question:
      'Ping gateway được, ping server cùng tổ chức theo IP được, nhưng HTTPS timeout. Khả năng cao là gì?',
    shortAnswer:
      'Đường IP tới server ổn. Nghi ACL/firewall chặn TCP/443, hoặc dịch vụ HTTPS không chạy.',
    explanation:
      'ICMP echo thành công không chứng minh TCP/443 mở. Extended ACL hoặc firewall có thể permit ICMP nhưng deny HTTPS. Kiểm tra show access-lists xem hit count deny, kiểm tra listen trên server, và thử từ host khác. Nếu chỉ một PC lỗi, xem proxy hoặc host firewall. Nếu mọi PC lỗi, xem ACL trên đường đi và trạng thái dịch vụ.',
    commands: [
      'show access-lists',
      'show ip interface',
      'telnet 10.1.20.10 443',
    ],
  },
]
