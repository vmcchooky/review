export type NocSection = {
  id: string
  label: string
  priority: 'phai-hoc' | 'nen-hoc' | 'bo-duoc'
  lead: string
  bullets: string[]
  rows?: { head: string; cells: string[] }[]
  commands?: string[]
  callout?: { title: string; body: string }
}

export const NOC_SECTIONS: NocSection[] = [
  {
    id: 'zabbix-triage',
    label: 'Zabbix alert triage',
    priority: 'phai-hoc',
    lead: 'Khi màn hình báo đỏ, NOC không "sửa thiết bị" trước — NOC xác định phạm vi và bằng chứng trước, rồi mới quyết định tự xử lý hay escalate.',
    bullets: [
      '**Nhận báo đỏ trên Zabbix:** đọc đúng tên trigger/host/thời gian trong alert, không suy đoán ngoài những gì màn hình ghi. Ví dụ mẫu: `Router biên HN — ICMP unreachable` lúc 09:12.',
      '**Xác định phạm vi trong 2 phút đầu:** một host hay cả site? Một interface hay toàn thiết bị? Nhiều alert cùng lúc thường trỏ về một nút gốc (uplink/đường truyền) thay vì nhiều lỗi độc lập.',
      '**Kiểm chứng bằng 3 nguồn độc lập:** ICMP (ping/traceroute từ NOC và từ host test) — SNMP (interface up/down, CPU, nhiệt độ qua đúng host agent) — syslog/log thiết bị (`show logging`). Ba nguồn cùng chỉ một hướng mới kết luận.',
      '**Tạo/chọn ticket và gắn mức độ:** P1 ảnh hưởng toàn site/dịch vụ khách hàng, P2 một phòng/nhóm user, P3 một máy đơn lẻ. Ghi vào ticket: thời điểm phát hiện, phạm vi, output đã thu thập, thay đổi đã làm.',
      '**Escalate khi:** quá ngưỡng SLA của mức độ đó, cần thay đổi cấu hình production chưa được duyệt, nghi lỗi nhà cung cấp/ISP, hoặc đã loại trừ hết lớp mình phụ trách mà nguyên nhân nằm ở lớp khác (server, ứng dụng, bảo mật). Escalate kèm bằng chứng, không escalate kèm câu "mạng chậm".',
    ],
    callout: {
      title: 'Câu trả lời mẫu khi bị hỏi "Zabbix báo đỏ, em làm gì đầu tiên?"',
      body: 'Đọc trigger và host, khoanh phạm vi một host/một site/toàn mạng, ping kiểm chứng, đối chiếu SNMP interface và syslog thiết bị, tạo ticket đúng P-level, xử lý trong quyền hạn — quá SLA hoặc ngoài phạm vi thì escalate kèm output. Không reboot thiết bị trước khi có bằng chứng, vì reboot xóa log và counters để chẩn đoán.',
    },
  },
  {
    id: 'snmp',
    label: 'SNMP polling vs trap',
    priority: 'phai-hoc',
    lead: 'SNMP có hai chiều ngược nhau: manager chủ động hỏi (polling) và thiết bị chủ động báo (trap). Nhầm hai chiều này là lỗi hay gặp nhất khi phỏng vấn NOC.',
    bullets: [
      '**Polling:** Zabbix/manager gửi GET tới agent trên thiết bị (agent nghe trên UDP/161) theo chu kỳ (ví dụ mỗi phút lấy ifOperStatus, CPU, bộ nhớ qua MIB/OID). Ưu điểm: biết trạng thái kể cả khi thiết bị im lặng. Nhược: độ trễ phụ thuộc chu kỳ poll.',
      '**Trap:** agent chủ động gửi thông báo ngay khi có sự kiện (link down, cổng err-disable, quạt hỏng) tới manager, manager nghe trap trên UDP/162 (SNMPv2c/v3 dùng community/user) — nhớ cặp port: GET tới agent UDP/161, trap về manager UDP/162. Ưu điểm: gần như tức thời. Nhược: UDP không đảm bảo tới đích — trap mất là manager không biết.',
      '**Syslog khác trap ở chỗ nào:** syslog là log có cấu trúc thời gian và mức severity gửi tới log server (UDP/514), dùng để truy vết nguyên nhân; trap là tín hiệu cảnh báo ngắn để kích alert. NOC dùng trap để biết "có chuyện", dùng syslog để biết "chuyện gì và vì sao".',
      'SNMPv2c dùng community string (điểm yếu: truyền rõ dạng đọc được), SNMPv3 có authPriv — nhắc đúng khi được hỏi vì sao mạng thật ưu tiên v3.',
    ],
    rows: [
      {
        head: 'Tiêu chí',
        cells: ['Polling', 'Trap'],
      },
      {
        head: 'Ai khởi tạo',
        cells: ['Manager hỏi thiết bị', 'Thiết bị chủ động gửi'],
      },
      {
        head: 'Độ trễ phát hiện',
        cells: ['Theo chu kỳ poll', 'Gần như tức thời'],
      },
      {
        head: 'Độ tin cậy',
        cells: ['Có thể hỏi lại', 'UDP — mất là mất hẳn'],
      },
      {
        head: 'Dùng để',
        cells: ['Xu hướng CPU/traffic, dashboard', 'Alert link down/sự kiện nóng'],
      },
    ],
    commands: ['show snmp', 'show interfaces status', 'show logging'],
  },
  {
    id: 'netflow',
    label: 'NetFlow cơ bản',
    priority: 'nen-hoc',
    lead: 'NetFlow ghi lại từng luồng hội thoại (flow) qua thiết bị: ai nói với ai, giao thức/cổng nào, bao nhiêu byte/gói, vào lúc nào — để trả lời các câu "mạng chậm do ai, đi đâu".',
    bullets: [
      '**Một flow** được nhận diện bằng bộ năm: IP nguồn, IP đích, cổng nguồn, cổng đích, giao thức (TCP/UDP/ICMP...). Collector (ví dụ Zabbix/NetFlow analyzer) gom flow thành bảng để tra cứu.',
      '**Dùng khi:** nghi nghẽn do một ứng dụng/host cụ thể, xác định top talker, kiểm tra traffic lạ ra Internet, đối chiếu sau thay đổi routing. Trước khi kết luận "mạng chậm", NetFlow cho biết luồng nào thực sự chiếm băng thông.',
      '**Phân biệt với SNMP:** SNMP cho biết interface chạy bao nhiêu bit/giây (tổng), NetFlow cho biết tổng đó gồm những hội thoại nào (chi tiết). Cần cả hai: SNMP để biết nghẽn ở đâu, NetFlow để biết nghẽn do ai.',
      'Ví dụ cấu hình Cisco IOS cũ (legacy): bật `ip flow ingress` tại interface cần đo và `ip flow-export destination 10.1.1.20 2055` để gửi về collector. IOS/IOS-XE mới dùng Flexible NetFlow (`flow record` / `flow exporter` / `flow monitor` gắn vào interface) — khi phỏng vấn nói rõ mình đang lấy ví dụ IOS cũ và biết tên cơ chế mới là đủ ở mức fresher.',
    ],
    commands: ['show ip flow export (IOS cũ)', 'show flow monitor (Flexible NetFlow)', 'show interfaces', 'show ip route'],
  },
  {
    id: 'ticket-sla',
    label: 'Ticket · SLA · Escalation · Handover',
    priority: 'phai-hoc',
    lead: 'NOC làm việc bằng ticket: mọi sự cố có chủ sở hữu, mốc thời gian, mức độ và trạng thái bàn giao rõ ràng — không xử lý "trong đầu" rồi quên khi hết ca.',
    bullets: [
      '**Một ticket đủ 6 thông tin:** ai báo, thiết bị/khu vực nào, phát hiện lúc mấy giờ, triệu chứng quan sát được, phạm vi (một máy/phòng/site), đã kiểm tra và thay đổi gì kèm output.',
      '**SLA tính theo mức độ:** P1 (toàn site/dịch vụ chính) phản ứng/phục hồi nhanh nhất, P2 (nhóm/phòng) vừa, P3 (một máy) chậm nhất — con số cụ thể theo hợp đồng từng công ty, nhưng phải nói được thứ tự ưu tiên và mốc escalate thay vì một con số bịa.',
      '**Escalate đúng lúc:** hết ngưỡng thời gian của mức độ, cần quyền thay đổi cấu hình production, hoặc nguyên nhân nằm ngoài phạm vi NOC (ISP, server, ứng dụng). Escalate kèm bộ bằng chứng đã thu thập để cấp trên không phải hỏi lại từ đầu.',
      '**Handover (bàn giao ca) viết như một đoạn tin nhắn gửi ca sau:** đã xử lý gì, kết quả đo được, còn mở việc gì, đang theo dõi chỉ số nào, mốc escalate tiếp theo là gì. Mẫu bàn giao nằm trong từng case ở mục Tình huống.',
    ],
    callout: {
      title: 'Nguyên tắc vàng khi trả lời',
      body: 'Thu thập trước khi thay đổi, thay đổi tối thiểu có kiểm soát, ghi lại mọi thay đổi vào ticket. "Em reboot luôn cho nhanh" là đáp án khiến nhà tuyển dụng NOC loại ngay.',
    },
  },
  {
    id: 'linux',
    label: 'Linux lệnh sinh tồn',
    priority: 'nen-hoc',
    lead: 'Trực NOC/IDC phải ssh được vào máy chủ Linux và trả lời 4 câu nhanh: máy này có sống không, CPU/RAM đang làm gì, dịch vụ nào đang chạy và cổng nào đang mở, log gần nhất nói gì.',
    bullets: [
      '**Kiểm sống và đường đi:** `ping 192.168.1.1` biết lớp mạng; tới được máy nhưng dịch vụ không phản hồi thì kiểm cổng bằng `ss -tlnp`.',
      '**Xem tài nguyên:** `top`/`htop` cho CPU/RAM theo tiến trình; `uptime` cho thời gian chạy và tải trung bình 1/5/15 phút — máy vừa reboot vì sự cố sẽ lộ ngay qua uptime ngắn bất thường.',
      '**Quản lý dịch vụ:** `systemctl status sshd` xem đang active hay failed kèm log gần nhất; khởi động lại dịch vụ chỉ sau khi đã đọc log lỗi — khởi động lại mù vẫn là đáp án sai ở Linux như reboot router.',
      '**Đọc log:** `journalctl -u sshd --since "-30 min"` theo systemd, hoặc `tail -f /var/log/messages` khi xử lý trực tiếp. Đối chiếu mốc thời gian log với mốc sự cố trên ticket là kỹ năng khoanh vùng cơ bản.',
      '**Kết nối an toàn:** `ssh admin@192.168.1.10` là cách vào máy chủ chuẩn; đăng nhập bằng tài khoản cá nhân và qua jump host khi được yêu cầu, không chia sẻ mật khẩu trong ticket.',
    ],
    rows: [
      { head: 'Cần biết', cells: ['Lệnh', 'Dùng khi nào'] },
      { head: 'Máy có sống', cells: ['ping 192.168.1.1', 'Phút đầu của mọi kiểm tra'] },
      { head: 'CPU/RAM', cells: ['top, uptime', 'Nghi treo/nghẽn tài nguyên'] },
      { head: 'Cổng đang mở', cells: ['ss -tlnp', 'Tới được máy nhưng dịch vụ câm'] },
      { head: 'Dịch vụ chết', cells: ['systemctl status sshd', 'Xem active/failed + log lỗi'] },
      { head: 'Log gần nhất', cells: ['journalctl -u sshd', 'Đọc nguyên nhân thay vì restart mù'] },
      { head: 'Đường đi mặc định', cells: ['ip route', 'Máy chủ lên mạng đúng gateway không'] },
    ],
    commands: ['ping 192.168.1.1', 'top', 'systemctl status sshd', 'journalctl -u sshd --since "-30 min"', 'ssh admin@192.168.1.10', 'ss -tlnp', 'ip route'],
  },
  {
    id: 'm365-ad',
    label: 'Microsoft 365 / AD cơ bản',
    priority: 'nen-hoc',
    lead: 'Chỉ cần mức hỗ trợ người dùng đầu tiên (first-line): khóa/mở tài khoản, đặt lại mật khẩu, hiểu OU/group và MFA — đủ cho câu hỏi "có biết AD/M365 không", không đào sâu thiết kế hệ thống.',
    bullets: [
      '**Khóa/mở tài khoản:** nhập sai mật khẩu nhiều lần làm tài khoản bị khóa (lockout) — việc đầu tiên là mở khóa tài khoản trong AD/M365 admin center, kiểm tra thời điểm khóa trùng với báo cáo của user, rồi mới đặt lại mật khẩu.',
      '**Đặt lại mật khẩu:** cấp mật khẩu tạm và bắt buộc đổi ở lần đăng nhập đầu, đồng thời kiểm tra user có đăng ký MFA/chưa; không bao giờ nhận mật khẩu qua chat/từ user khác, không ghi mật khẩu vào ticket.',
      '**OU và group:** OU (organizational unit) là thùng chứa tài khoản/máy tính theo phòng-ban để áp policy; group gộp người dùng để cấp quyền truy cập dùng chung. Nói đúng vai trò này là đủ ở mức fresher.',
      '**MFA:** đăng nhập cần thêm yếu tố thứ hai (ứng dụng authenticator, tin nhắn, khóa cứng) ngoài mật khẩu — user báo "đăng nhập được nhưng bị hỏi mã liên tục" thường là đổi điện thoại/mất authenticator, xử lý bằng đặt lại phương thức MFA theo quy trình có xác minh danh tính.',
      '**Account bị disable khác khóa ở chỗ nào:** khóa là tạm thời do chính sách bảo mật (mở được ngay), disable là chủ đích dừng quyền của quản trị — khi bàn giao ca phải phân biệt rõ để ca sau không mở nhầm.',
    ],
  },
  {
    id: 'gre-ipsec',
    label: 'GRE vs IPsec + mini-case MTU',
    priority: 'phai-hoc',
    lead: 'GRE tạo đường hầm lớp 3 không mã hóa; IPsec mã hóa và xác thực dữ liệu. Thực tế hay gặp GRE-over-IPsec: GRE lo việc vận chuyển đa giao thức/multicast, IPsec bọc ngoài lo bảo mật.',
    bullets: [
      '**GRE (Generic Routing Encapsulation):** đóng gói gói IP (kể cả multicast, giao thức định tuyến) vào một gói IP khác tới đầu tunnel. Không mã hóa — ai bắt được gói thấy nguyên nội dung. Overhead 24 byte mỗi gói, gồm outer IP header 20 byte + GRE header cơ bản 4 byte.',
      '**IPsec:** IKE thương lượng Phase 1/2, ESP mã hóa + xác thực dữ liệu thật. Overhead ESP cuộn quanh 50–70 byte tùy thuật toán — là nguyên nhân trực tiếp gây vấn đề MTU khi quên tính.',
      '**Vì sao dùng GRE-over-IPsec:** OSPF/EIGRP/BGP chạy multicast qua GRE, bên ngoài được IPsec bảo vệ. Trả lời được câu "dùng IPsec thuần có chạy OSPF multicast không" (mặc định không) mới phân biệt được ứng viên biết thiết kế với thuộc định nghĩa.',
      '**MTU/MSS:** mặc định interface 1500; tunnel cộng overhead sẽ vượt MTU đường truyền thật → gói lớn bị drop thầm (đặc biệt với DF bit và traffic ứng dụng), trong khi ping nhỏ vẫn thông. Đó là mini-case dưới đây.',
    ],
    rows: [
      { head: 'Tiêu chí', cells: ['GRE', 'IPsec (ESP)'] },
      { head: 'Đóng gói', cells: ['IP-in-IP, 24 byte overhead (outer IP 20 + GRE header 4)', 'ESP bọc gói thật, ~50–70 byte'] },
      { head: 'Mã hóa/xác thực', cells: ['Không có', 'Có — mã hóa + toàn vẹn'] },
      { head: 'Multicast/routing', cells: ['Chạy được (OSPF/BGP qua tunnel)', 'Mặc định không cho multicast'] },
      { head: 'Hạn chế chính', cells: ['Lộ nội dung nếu đi đường công cộng', 'Overhead lớn → nhạy cảm MTU/MSS'] },
      { head: 'Dùng khi', cells: ['Tunnel nội bộ, cần đa giao thức', 'Đường liên site qua Internet công cộng'] },
    ],
    callout: {
      title: 'Mini-case: tunnel up, ping nhỏ thông, ứng dụng treo',
      body: 'Triệu chứng: `show interface tunnel` up/up, ping mặc định (gói nhỏ) qua tunnel thông 100%, nhưng mở ERP/đăng nhập chậm treo ở bước tải dữ liệu lớn. Kiểm tra: `ping 10.1.20.10 size 1400 df-bit` bắt đầu rớt ở kích thước lớn → nghi MTU. Ở đây tunnel GRE-over-IPsec cộng overhead vượt MTU WAN 1500 mà không hạ `ip mtu` trên tunnel interface và không có MSS clamp cho TCP. Xử lý: hạ MTU tunnel xuống mức an toàn (thường ~1400) hoặc cấu hình `ip tcp adjust-mss`, xác minh lại bằng ping size tăng dần và mở ERP thật. Bài học phỏng vấn: "tunnel up" chỉ chứng minh lớp hầm sống, không chứng minh payload kích thước thật qua được.',
    },
    commands: ['show interface tunnel0', 'ping 192.168.1.1 size 1400 df-bit', 'ping 192.168.1.1 size 1472 df-bit', 'ip mtu 1400'],
  },
  {
    id: 'radius',
    label: '802.1X / RADIUS / Wi-Fi Enterprise',
    priority: 'phai-hoc',
    lead: '802.1X là cơ chế xác thực trước khi cho thiết bị vào mạng: máy tính (supplicant) — cổng truy cập (authenticator) — máy chủ xác thực (authentication server, thường là RADIUS).',
    bullets: [
      '**Bước 1 — Supplicant yêu cầu vào mạng:** thiết bị (laptop/điện thoại) gửi yêu cầu kết nối tới AP/switch khi chưa được xác thực; cổng ở trạng thái chặn mọi traffic ngoài EAP.',
      '**Bước 2 — Authenticator chuyển tiếp:** AP/switch đóng vai trò authenticator, chuyển gói EAP (chứa thông tin xác thực của supplicant) tới RADIUS server ở UDP/1812.',
      '**Bước 3 — Auth server đối chiếu:** RADIUS kiểm tra tài khoản/chứng chỉ với nguồn danh tính (thường là AD), trả ACCEPT hoặc REJECT kèm thuộc tính (VLAN giao cho user, thời lượng phiên).Accounting ghi lại nhật ký phiên ở UDP/1813.',
      '**Bước 4 — Mở cổng theo kết quả:** nhận ACCEPT, authenticator mở cổng cho đúng VLAN được cấp và cho traffic nghiệp vụ. REJECT thì cổng giữ trạng thái chặn — user thấy "kết nối được SSID nhưng xoáy tròn ở obtained IP/authenticating".',
      '**EAP** là khuôn (framework) vận chuyển thông tin xác thực; các biến thể hay gặp là PEAP (dùng TLS bọc ngoài) và EAP-TLS (dùng chứng chỉ hai chiều) — nói được hai tên này là đủ cho vòng fresher.',
    ],
    rows: [
      { head: 'Tiêu chí', cells: ['WPA2-Enterprise (802.1X)', 'WPA2-PSK'] },
      { head: 'Xác thực', cells: ['Tài khoản/chứng chỉ riêng từng user qua RADIUS', 'Một mật khẩu dùng chung cho cả SSID'] },
      { head: 'Hậu quả khi nhân viên nghỉ', cells: ['Disable tài khoản là xong', 'Phải đổi mật khẩu toàn SSID'] },
      { head: 'Truy vết', cells: ['Biết user nào vào lúc nào, ở AP nào', 'Không phân biệt được ai dùng mật khẩu chung'] },
      { head: 'Độ phức tạp', cells: ['Cần RADIUS/AD/chứng chỉ', 'Đặt nhanh, phù hợp mạng nhỏ/khách thăm'] },
    ],
    callout: {
      title: 'TACACS+ khác RADIUS ở điểm nào (câu hỏi kèm hay gặp)',
      body: 'RADIUS (UDP 1812/1813) gộp xác thực + ủy quyền và hay dùng cho network access/Wi-Fi. TACACS+ (TCP/49) tách riêng Authorization nên điều khiển được từng lệnh quản trị thiết bị — đó là lý do mạng doanh nghiệp dùng TACACS+ cho quyền admin router/switch và RADIUS cho người dùng Wi-Fi.',
    },
  },
  {
    id: 'eigrp',
    label: 'EIGRP cơ chế (DUAL)',
    priority: 'nen-hoc',
    lead: 'EIGRP dùng thuật toán DUAL để chọn đường dự phòng tức thì mà không cần tính lại toàn bộ bảng như OSPF chạy lại thuật toán. Ba khái niệm phải nói trơn: successor, feasible successor, stuck-in-active.',
    bullets: [
      '**Successor** là đường tốt nhất hiện tại tới một đích (metric thấp nhất) — đường này đang nằm trong bảng định tuyến.',
      '**Feasible successor** là đường dự phòng đạt điều kiện feasibility: reported distance (FD mà hàng xóm báo) của đường dự phòng nhỏ hơn feasible distance (metric tốt nhất hiện tại của ta). Đạt điều kiện thì chuyển sang dự phòng ngay lập tức khi successor mất — không cần hỏi hàng xóm.',
      '**DUAL (Diffusing Update Algorithm)** bảo đảm không tạo vòng lặp nhờ điều kiện feasibility ở trên; khi không có đường khả thi, router gửi query hỏi hàng xóm tìm đường thay thế.',
      '**Query/Reply:** router đặt đích ở trạng thái active và gửi query tới các hàng xóm; hàng xóm có đường tốt hơn thì reply kèm điều kiện mới. Chỉ khi nhận đủ reply (hoặc hết active timer) mới chọn successor mới.',
      '**Stuck-in-active (SIA):** query không nhận được reply đủ lâu (hết active timer, mặc định 3 phút trên IOS) → route bị xóa và adjacency có thể bị reset. Nguyên nhân kinh điển: một router ở xa mất đường nhưng không trả lời, hoặc link/query bị chặn giữa chừng.',
      '**Cách xử lý SIA ở mức fresher:** xác định prefix đang active (`show ip eigrp topology`), kiểm tra hàng xóm không trả lời và link tới họ, thu hẹp phạm vi bằng stub routing cho các site lá chỉ có một đường lên (site lá không cần trả lời query thay mạng khác).',
      '**Metric EIGRP** mặc định dùng băng thông nhỏ nhất và độ trễ cộng dồn (k hệ số 1 và 3) — khác OSPF dùng cost theo băng thông tham chiếu; được hỏi "EIGRP khác OSPF ở chỗ nào" thì trả lời bằng metric + DUAL + bám neighbor bằng hello gói nhỏ chỉ khi cần.',
      '**AD:** EIGRP nội bộ 90, EIGRP summary 5, EIGRP external 170 — nhắc kèm iBGP 200 để không nhầm EIGRP với BGP khi bị hỏi ngược.',
    ],
    commands: ['show ip eigrp neighbors', 'show ip eigrp topology', 'show ip route eigrp'],
  },
]

export const EIGRP_FACTS = NOC_SECTIONS.find((s) => s.id === 'eigrp')?.bullets ?? []

export const LINUX_COMMANDS = [
  { cmd: 'ping 192.168.1.1', use: 'Xác nhận lớp mạng thông tới đích' },
  { cmd: 'top', use: 'Xem CPU/RAM theo tiến trình đang chạy' },
  { cmd: 'systemctl status sshd', use: 'Dịch vụ active hay failed, kèm log gần nhất' },
  { cmd: 'journalctl -u sshd', use: 'Đọc log của một dịch vụ theo systemd' },
  { cmd: 'ssh admin@192.168.1.10', use: 'Đăng nhập quản trị máy chủ từ xa' },
  { cmd: 'ss -tlnp', use: 'Liệt kê cổng TCP/UDP đang nghe và tiến trình giữ cổng' },
  { cmd: 'ip route', use: 'Kiểm tra gateway mặc định và route của máy chủ' },
]
