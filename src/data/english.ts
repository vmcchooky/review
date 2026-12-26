export type EnglishScript = {
  id: string
  title: string
  when: string
  /** Lời thoại mẫu, câu ngắn ở mức B1–B2, viết theo thông tin cá nhân thật của người học. */
  lines: string[]
  vocab: { word: string; meaning: string }[]
}

export const ENGLISH_SCRIPTS: EnglishScript[] = [
  {
    id: 'self-intro',
    title: 'Self-introduction (60–90 seconds)',
    when: 'Câu mở đầu gần như chắc chắn: "Tell me about yourself."',
    lines: [
      'Hello, my name is Vo Manh Cuong. I graduated in Computer Networks and Data Communication with a GPA of 8.43 out of 10.',
      'At university, I focused on IP networking: subnetting, VLANs, routing with OSPF, and troubleshooting basic network problems.',
      'I also finished the NetAcad CCNA courses and received the NetAcad course-completion badges. I have not taken the CCNA 200-301 exam yet, and I plan to take it in early January 2027.',
      'Outside class, I built a personal project called MoonStorm for backing up and checking configuration changes on network devices.',
      'My English level is PET B1, 152 points. I am still improving it every day for technical work.',
      'I am now looking for a fresher network role where I can learn production operations and grow with a senior team. Thank you.',
    ],
    vocab: [
      { word: 'graduate in ...', meaning: 'tốt nghiệp chuyên ngành ...' },
      { word: 'focus on', meaning: 'tập trung vào' },
      { word: 'course-completion badge', meaning: 'huy hiệu hoàn thành khóa học (chưa phải chứng chỉ thi)' },
      { word: 'production operations', meaning: 'vận hành mạng thật' },
    ],
  },
  {
    id: 'moonstorm',
    title: 'Project: MoonStorm (personal project)',
    when: 'Nhà tuyển dụng hỏi về dự án cá nhân. Nói ngắn: vấn đề → việc tôi làm → kết quả quan sát được.',
    lines: [
      'MoonStorm is my personal project. It backs up device configurations and checks what changed.',
      'The problem is simple. When you manage many devices, you can miss a small configuration change. A small change can cause a big outage.',
      'So I built a tool that collects configurations from different vendors, such as Cisco, MikroTik, and FortiGate.',
      'Then the tool compares the new configuration with the old one and shows the difference clearly.',
      'With this tool, I can review changes faster and keep a clean history of each device.',
      'This project taught me two things: how different vendors write similar commands, and why change review is important in network operations.',
    ],
    vocab: [
      { word: 'back up', meaning: 'sao lưu' },
      { word: 'configuration change', meaning: 'thay đổi cấu hình' },
      { word: 'compare / difference', meaning: 'đối chiếu / sự khác biệt' },
      { word: 'outage', meaning: 'sự cố mất kết nối' },
      { word: 'review changes faster', meaning: 'rà soát thay đổi nhanh hơn' },
    ],
  },
  {
    id: 'final-report',
    title: 'Project: Advanced Computer Networks final report (STAR)',
    when: 'Giới thiệu dự án mạng doanh nghiệp của môn học. Gọi đúng tên: báo cáo cuối kỳ môn Mạng máy tính nâng cao (Advanced Computer Networks final report). Không gọi là đồ án tốt nghiệp.',
    lines: [
      'In my Advanced Computer Networks course, I completed a final report about an enterprise network design.',
      'Situation: I needed to design a wired and wireless network for a company with a head office and a branch. Each department had a different number of users.',
      'Task: I had to plan VLANs and IP addressing for IPv4 and IPv6, then connect the sites and secure the wireless network.',
      'Action: I calculated subnets with VLSM, from the largest group to the smallest. I used EtherChannel and Rapid PVST+ on the switches, and EIGRP with OSPF redistribution for routing.',
      'I also configured PPP and GRE tunnels, IPsec VPN between the sites, and NAT, DHCP, ACLs, and SSH for daily services and security.',
      'For wireless, I used a WLC with four SSIDs and WPA2-Enterprise with 802.1X and RADIUS. I also made a heatmap for a 500-square-metre office.',
      'Result: I finished a complete design in Packet Tracer, with an IP plan and clear reasons for each decision.',
      'This report helped me connect the theory from class with a real enterprise network design.',
    ],
    vocab: [
      { word: 'final report', meaning: 'báo cáo cuối kỳ' },
      { word: 'department', meaning: 'phòng ban' },
      { word: 'plan IP addressing', meaning: 'lập kế hoạch địa chỉ IP' },
      { word: 'VLSM', meaning: 'chia subnet theo nhu cầu host' },
      { word: 'connect theory with practice', meaning: 'nối lý thuyết với thực tế' },
    ],
  },
  {
    id: 'why-viettel-idc',
    title: 'Why Viettel IDC?',
    when: 'Chỉ dùng khi phỏng vấn vị trí Trực Vận hành NOC IT tại Viettel IDC. Nhấn mạnh monitoring, incident handling, học vận hành datacenter.',
    lines: [
      'I want to work at Viettel IDC because I want to learn real data-center operations.',
      'In a NOC, I will learn how to monitor alerts, find the scope of an incident, and work with tickets and SLAs.',
      'I like this kind of work because it needs calm thinking and clear steps, not rushed changes.',
      'I also want to learn from senior engineers in a professional operations team.',
      'I believe this is the right place for me to turn my university knowledge into real operational skills.',
    ],
    vocab: [
      { word: 'data-center operations', meaning: 'vận hành trung tâm dữ liệu' },
      { word: 'monitor alerts', meaning: 'giám sát cảnh báo' },
      { word: 'scope of an incident', meaning: 'phạm vi ảnh hưởng của sự cố' },
      { word: 'rushed changes', meaning: 'thay đổi vội vàng' },
    ],
  },
  {
    id: 'why-cmc',
    title: 'Why CMC Telecom?',
    when: 'Chỉ dùng khi phỏng vấn Fresher Network Engineer tại CMC Telecom. Nhấn mạnh mạng khách hàng/doanh nghiệp và lộ trình fresher.',
    lines: [
      'I want to work at CMC Telecom because I want to build a career in enterprise networking.',
      'I am interested in LAN, WAN, and VPN work for business customers, because each customer has a different need.',
      'As a fresher, I know I still need guidance. I value a team that trains juniors step by step on real projects.',
      'I also like that a telecom company has many kinds of networks, so I can learn OSPF, NAT, ACLs, and troubleshooting in real situations.',
      'I want to grow from a fresher engineer into a reliable network engineer at CMC Telecom.',
    ],
    vocab: [
      { word: 'enterprise networking', meaning: 'mạng doanh nghiệp' },
      { word: 'business customer', meaning: 'khách hàng doanh nghiệp' },
      { word: 'step by step', meaning: 'từng bước một' },
      { word: 'reliable', meaning: 'đáng tin cậy' },
    ],
  },
  {
    id: 'why-no-ccna-yet',
    title: 'Why have you not taken CCNA yet?',
    when: 'Câu hỏi gần như chắc chắn vì hồ sơ có NetAcad badges nhưng chưa có chứng chỉ thi. Trả lời thẳng, nêu kế hoạch cụ thể, không xin lỗi dài dòng.',
    lines: [
      'I finished the NetAcad CCNA courses and received the NetAcad course-completion badges. These badges show course completion; they are not the CCNA exam certificate.',
      'I have not taken the CCNA 200-301 exam yet because I focused on finishing my degree first.',
      'Now I have a clear plan. I am reviewing the core topics every day, and I will take the exam in early January 2027.',
      'For this interview, I prepared the most important topics: subnetting, VLANs, OSPF, NAT, DHCP and DNS, ACLs, and troubleshooting.',
      'So the exam is coming soon, but my knowledge is already ready for a fresher role.',
    ],
    vocab: [
      { word: 'course-completion badges', meaning: 'huy hiệu hoàn thành khóa NetAcad, chưa phải chứng chỉ thi CCNA' },
      { word: 'finish my degree first', meaning: 'hoàn thành bằng cấp trước' },
      { word: 'clear plan', meaning: 'kế hoạch rõ ràng' },
      { word: 'core topics', meaning: 'các chủ đề cốt lõi' },
    ],
  },
  {
    id: 'weakness',
    title: 'Your weakness? (broadcast by magic number)',
    when: 'Câu hỏi điểm yếu. Chọn đúng điểm yếu thật (tính broadcast bằng magic number còn chậm), nói kèm cách đang khắc phục bằng luyện tập có bấm giờ.',
    lines: [
      'My weakness is speed in subnetting. Calculating the broadcast address with the magic number method is still slow for me.',
      'I know the steps: find the block size, find the block number, then add block size minus one for the broadcast address.',
      'To fix this, I practice every day with timed exercises. I say the steps out loud, from prefix to block size, to network, to broadcast.',
      'I also practice VLSM by starting from the largest subnet to the smallest subnet.',
      'I am improving week by week, and subnetting is now one of the topics I practice most.',
    ],
    vocab: [
      { word: 'weakness', meaning: 'điểm yếu' },
      { word: 'block size', meaning: 'kích thước khối (256 − octet của mask)' },
      { word: 'timed exercises', meaning: 'bài tập có bấm giờ' },
      { word: 'out loud', meaning: 'nói thành lời' },
    ],
  },
]

export type EnglishQa = {
  id: string
  question: string
  answer: string[]
  keywords: string[]
}

export const ENGLISH_QA: EnglishQa[] = [
  {
    id: 'subnetting',
    question: 'How do you calculate a subnet?',
    answer: [
      'First, I convert the prefix length to a subnet mask.',
      'Second, I find the interesting octet and calculate the block size: 256 minus the mask value in that octet.',
      'Third, I find which block contains the IP address. The first address in the block is the network address.',
      'The last address in the block is the broadcast address. The usable hosts are between them.',
    ],
    keywords: ['prefix', 'interesting octet', 'block size', 'broadcast address', 'usable hosts'],
  },
  {
    id: 'ospf',
    question: 'How does OSPF choose the best route?',
    answer: [
      'OSPF is a link-state routing protocol. Each router sends Hello packets to find neighbors.',
      'Neighbors exchange link-state information and build the same database.',
      'Then each router runs the Dijkstra algorithm and calculates the cost to every network.',
      'The route with the lowest cost is installed in the routing table.',
    ],
    keywords: ['link-state', 'Hello', 'database', 'Dijkstra', 'lowest cost'],
  },
  {
    id: 'vlan',
    question: 'What is the difference between a VLAN and a subnet?',
    answer: [
      'A VLAN is a broadcast domain at Layer 2, so hosts in the same VLAN can talk directly.',
      'A subnet is an IP network at Layer 3. Hosts in different subnets must go through a gateway.',
      'In practice, one VLAN usually has one subnet, but they are two different concepts.',
      'A router or a Layer 3 switch routes traffic between VLANs.',
    ],
    keywords: ['broadcast domain', 'Layer 2', 'Layer 3', 'default gateway', 'SVI'],
  },
  {
    id: 'nat',
    question: 'Why do we need NAT?',
    answer: [
      'Private IP addresses cannot be routed on the Internet.',
      'NAT translates private inside addresses to public outside addresses.',
      'PAT allows many inside hosts to share one public IP address by using different ports.',
      'Static NAT is usually used when a server inside must be reached from the Internet.',
    ],
    keywords: ['private IP', 'translate', 'PAT', 'port', 'static NAT'],
  },
  {
    id: 'troubleshooting',
    question: 'How do you troubleshoot a network problem?',
    answer: [
      'First, I find the scope: one user, one room, or the whole site.',
      'Then I work from the bottom up: cable and link, VLAN, IP address and gateway, DNS, then the application.',
      'I use simple commands to prove each step, for example ipconfig, ping, and tracert on a user PC.',
      'Ping success only proves ICMP works. If a website fails, I still check DNS and TCP, for example port 443.',
    ],
    keywords: ['scope', 'bottom up', 'prove each step', 'ICMP', 'DNS and TCP'],
  },
  {
    id: 'vpn',
    question: 'What is the difference between GRE and IPsec?',
    answer: [
      'GRE creates a tunnel and carries packets inside other IP packets, but it does not encrypt data.',
      'IPsec encrypts and protects the data, and IKE builds the security association first.',
      'Many networks use GRE over IPsec: GRE carries the traffic, and IPsec protects it.',
      'One common problem is MTU, because tunnel overhead can make large packets fail.',
    ],
    keywords: ['tunnel', 'encrypt', 'IKE', 'GRE over IPsec', 'MTU'],
  },
  {
    id: 'dns-dhcp',
    question: 'What happens when a PC gets an IP address with DHCP and opens a website?',
    answer: [
      'With DHCP, the PC sends Discover, receives Offer, sends Request, and gets an ACK with an IP address, gateway, and DNS server.',
      'When the user opens a website, the PC asks DNS first to get the IP address.',
      'Then the PC opens a TCP connection to port 443 for HTTPS.',
      'If the IP address is 169.254.x.x, DHCP has failed, so the PC cannot reach the gateway.',
    ],
    keywords: ['DORA', 'Offer and ACK', '169.254.x.x', 'DNS', 'port 443'],
  },
  {
    id: 'stp',
    question: 'Why do we need STP?',
    answer: [
      'STP prevents Layer 2 loops when there are redundant links between switches.',
      'Switches elect one root bridge with the lowest bridge ID.',
      'Then STP chooses root ports and designated ports, and blocks other ports.',
      'LoopGuard and BPDU Guard protect the network when BPDUs are lost or a cable creates a loop.',
    ],
    keywords: ['Layer 2 loop', 'root bridge', 'bridge ID', 'blocked port', 'BPDU Guard'],
  },
  {
    id: 'monitoring',
    question: 'How do you monitor a network?',
    answer: [
      'We use SNMP polling to collect interface status, CPU, and memory from devices.',
      'Traps and syslog send important events and logs to the monitoring server, for example in Zabbix.',
      'When an alert appears, I first find the scope: one device, one site, or many sites.',
      'Then I create a ticket, check the logs, and escalate to level 2 if the problem is out of my scope or over the SLA time.',
    ],
    keywords: ['SNMP polling', 'trap', 'syslog', 'Zabbix', 'escalate'],
  },
  {
    id: 'incident',
    question: 'There is an incident at night. What do you do first?',
    answer: [
      'First, I stay calm and read the alert carefully: which device, which site, and what time.',
      'I check the scope and collect evidence, for example ping results, interface status, and logs.',
      'I do not reboot devices immediately, because rebooting can delete important logs.',
      'Then I create or update the ticket, fix the problem if it is in my scope, or escalate with the evidence.',
      'Finally, I write a clear handover note for the next shift.',
    ],
    keywords: ['stay calm', 'scope', 'evidence', 'do not reboot immediately', 'handover note'],
  },
]
