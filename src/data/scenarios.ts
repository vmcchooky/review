export type ScenarioCase = {
  id: string
  code: string
  title: string
  tags: string[]
  /** Mức ưu tiên khi gấp */
  priority: 'phai-hoc' | 'nen-hoc'
  ticket: {
    reporter: string
    time: string
    scope: string
    symptom: string
    noise: string
  }
  first5: string[]
  outputTitle: string
  output: string
  diagnosis: string[]
  rootCause: string
  fix: string[]
  commands: string[]
  escalateWhen: string[]
  handover: string[]
  followUps: { question: string; answer: string }[]
}

export const SCENARIOS: ScenarioCase[] = [
  {
    id: 'vpn-branch',
    code: 'INC-01',
    title: 'Chi nhánh mất kết nối qua VPN',
    tags: ['WAN', 'IPsec', 'NOC'],
    priority: 'phai-hoc',
    ticket: {
      reporter: 'Chi nhánh Hải Phòng — chị Lan, kế toán',
      time: '09:12',
      scope: 'Một chi nhánh; tổng công ty và các chi nhánh khác bình thường (đã hỏi phòng bên cạnh)',
      symptom:
        'Không vào được ERP nội bộ và thư mục dùng chung ở tổng công ty từ 09:12. Mạng Wi-Fi trong chi nhánh vẫn có Internet.',
      noise: 'Chị Lan bổ sung "mạng ở nhà em cũng chậm hôm qua" và phòng kỹ thuật vừa đổi mật khẩu Wi-Fi tuần trước — hai chi tiết này không liên quan tới triệu chứng hiện tại, cần gạt qua một bên và tập trung vào phạm vi một chi nhánh.',
    },
    first5: [
      'Khoanh phạm vi trước: chỉ chi nhánh này hay nhiều site? (Đã rõ: một site → lỗi cục bộ ở chi nhánh/WAN của chi nhánh.)',
      'Tại router chi nhánh: `show ip interface brief` xem WAN có up/up không — cổng down thì xử lý lớp vật lý trước, chưa đụng VPN.',
      'Ping IP công cộng của gateway tổng công ty để tách "WAN đứt" khỏi "VPN đứt".',
      'Đọc trạng thái IPsec: `show crypto isakmp sa` và `show crypto ipsec sa` — phân biệt chết Phase 1 (IKE), chết Phase 2 (IPsec), hay cả hai Phase đã sống mà vẫn không qua được traffic.',
      'Kiểm tra giờ hệ thống (`show clock`) — lệch giờ lớn làm IKE không bắt tay được; kiểm tra route tới subnet tổng công ty.',
    ],
    outputTitle: 'Router chi nhánh — `show crypto isakmp sa` lúc 09:14',
    output: `R-BR# show crypto isakmp sa
dst            src             state          conn-id slot status
203.0.113.1    198.51.100.23   MM_NO_STATE    1001    0    ACTIVE

R-BR# show crypto ipsec sa
interface: GigabitEthernet0/0
    Crypto map tag: CMAP, local addr 198.51.100.23

    protected vrf: (none)
    local  ident (addr/mask/prot/port): (192.168.5.0/255.255.255.0/0/0)
    remote ident (addr/mask/prot/port): (10.1.20.0/255.255.255.0/0/0)
    current_peer: 203.0.113.1

    #pkts encaps: 0
    #pkts decaps: 0`,
    diagnosis: [
      '`MM_NO_STATE` nghĩa là Phase 1 (IKE) chưa bao giờ thương lượng thành công trên SA này — còn ở Main Mode dở dang.',
      '`#pkts encaps/decaps: 0` xác nhận không có gói nào từng qua tunnel trong phiên này; lỗi nằm ở bắt tay IKE, chưa tới bước mã hóa dữ liệu.',
      'Đọc `local ident`/`remote ident` đúng cách: đó là mạng được bảo vệ hai phía theo crypto ACL (LAN chi nhánh 192.168.5.0/24 ↔ subnet ERP 10.1.20.0/24), không phải IP public của peer — IP peer nằm ở `current_peer`.',
      'WAN của chi nhánh sống (có Internet, peer reachable) nên loại trừ đứt cáp/ISP. Hẹp tiếp vào Phase 1: pre-shared key, proposal (encryption/hash/DH group), giờ, hoặc ACL chặn UDP/500.',
    ],
    rootCause:
      'Đêm trước, đội change ở tổng công ty nâng policy IKEv1 phía tổng công ty lên `aes256/sha256/group14`, nhưng chi nhánh vẫn cấu hình `aes128/sha1/group2` (lệch proposal), đồng thời pre-shared key phía chi nhánh chưa được cập nhật. Hai bên không tìm được proposal chung nên Phase 1 kẹt ở `MM_NO_STATE`. Toàn bộ case này dùng IKEv1 (lệnh `isakmp`, trạng thái `MM_NO_STATE`/`QM_IDLE`); nếu thiết bị chạy IKEv2 thì lệnh tương ứng là `show crypto ikev2 sa` và proposal xem bằng `show crypto ikev2 proposal`, đừng trộn hai bộ lệnh trong một câu trả lời.',
    fix: [
      'Đối chiếu cấu hình hai đầu bằng lệnh chỉ đọc trước (IKEv1): `show crypto isakmp policy` và `show run | section crypto isakmp`. Nếu hai đầu chạy IKEv2 thì dùng `show crypto ikev2 proposal` / `show crypto ikev2 sa` thay thế.',
      'Sửa proposal và key cho khớp đúng change record đã duyệt — không tự ý đổi sang proposal yếu hơn để "cho qua".',
      'Xóa SA chết để ép thương lượng lại: `clear crypto isakmp` (hoặc `clear crypto isakmp <connection-id>` lấy từ cột conn-id) cho Phase 1, và `clear crypto sa peer 203.0.113.1` cho SA IPsec Phase 2 nếu cần. Lưu ý cú pháp IOS không có `clear crypto isakmp sa`.',
      'Xác minh lại: `show crypto isakmp sa` chuyển sang trạng thái thương lượng xong (QM_IDLE trên IOS cũ/IKEv1), `show crypto ipsec sa` thấy số gói encaps tăng khi ping thử từ LAN chi nhánh tới ERP.',
      'Ping thử từ host LAN chi nhánh tới một máy ERP; ghi lại thời gian tunnel lên vào ticket.',
    ],
    commands: [
      'show ip interface brief',
      'show crypto isakmp sa',
      'show crypto ipsec sa',
      'show crypto isakmp policy',
      'clear crypto isakmp',
      'clear crypto sa peer 203.0.113.1',
      'ping 10.1.20.10 source 192.168.5.1',
    ],
    escalateWhen: [
      'Kênh WAN của chi nhánh down/up hoặc ISP báo lỗi đường truyền → chuyển cấp 2 + mở ticket với ISP, không tiếp tục sửa VPN khi đường truyền chưa có.',
      'Sau 15 phút (theo SLA P1 nội bộ mẫu) Phase 1 vẫn không lên dù cấu hình hai đầu đã khớp trên giấy → escalate cấp 2 kèm output đã thu thập, không tự đổi cấu hình production khi chưa được duyệt.',
      'Phát hiện thay đổi trái phép ngoài change window → escalate cho quản lý trực ca, không tự ý revert nếu chưa rõ phạm vi ảnh hưởng.',
    ],
    handover: [
      'Đã sửa proposal/PSK phía chi nhánh lúc 09:31 theo change record CHG-xxxx; tunnel lên lúc 09:33, ping ERP thông 5/5.',
      'Cần theo dõi 30 phút: nếu rớt lại, kiểm tra phía tổng công ty còn giữ proposal cũ gây xung đột khi rekey.',
      'Còn mở: rà soát toàn bộ chi nhánh khác có cùng template cũ hay không để tránh lặp lại ở lần rekey tới.',
    ],
    followUps: [
      {
        question: 'Vì sao không reboot router chi nhánh cho nhanh?',
        answer:
          'Reboot không sửa lệch proposal/key — lên lại vẫn `MM_NO_STATE`. Ngoài ra reboot làm mất trạng thái, log tạm và có thể kéo dài thời gian gián đoạn. NOC xử lý theo nguyên tắc: thu thập bằng chứng (output) trước, thay đổi tối thiểu có kiểm soát, không "rút điện cho xong".',
      },
      {
        question: 'Vậy sửa bằng lệnh gì nếu nghi lệch giờ?',
        answer:
          'Đọc `show clock` hai đầu; nếu lệch, kiểm tra `show ntp associations` rồi mới sửa `ntp server 192.168.1.1`. IKE yêu cầu thời gian hợp lệ — sửa giờ là thay đổi có ảnh hưởng, cần ghi vào ticket như các thay đổi khác.',
      },
      {
        question: 'Tunnel Phase 1 và Phase 2 đều lên nhưng user vẫn không vào được ERP thì kiểm tra gì tiếp?',
        answer:
          'Thứ tự: route tới subnet ERP ở chi nhánh, ACL sau giải mã (`show access-lists` xem hit), NAT có vô tình NAT traffic VPN ra ngoài hay không, rồi mới tới phía dịch vụ ERP. Tunnel "lên" chỉ chứng minh mã hóa chạy, không chứng minh traffic ứng dụng qua được.',
      },
    ],
  },
  {
    id: 'stp-loop',
    code: 'INC-02',
    title: 'Vòng lặp STP / MAC flapping',
    tags: ['LAN', 'STP', 'Access switch'],
    priority: 'phai-hoc',
    ticket: {
      reporter: 'Helpdesk — 4 nhân viên phòng Kinh doanh tầng 2',
      time: '14:05',
      scope: 'Một phòng/VLAN 10 ở tầng 2; các VLAN và tầng khác bình thường',
      symptom:
        'Mạng rất chậm, thỉnh thoảng rớt kết nối. Ping gateway lúc được lúc mất. Máy in chung trong phòng không in được.',
      noise: 'Một bạn báo "mạng chậm từ sáng do trời mưa" — yếu tố thời tiết không giải thích được MAC nhảy cổng trong log switch, cần dựa vào bằng chứng thiết bị.',
    },
    first5: [
      'Giữ nguyên hiện trường: không reboot switch. Đọc log trước: `show logging | include MACFLAP|SPANTREE`.',
      'Khoanh VLAN và cổng liên quan bằng MAC đang flapping: `show mac address-table address 001e.c9a1.4f20`.',
      'Xem `show interfaces status` (cổng err-disable) và `show spanning-tree inconsistentports` để thấy cổng nào bị chặn bất nhất (vì rootguard/bpduguard/loopguard).',
      'Kiểm tra vật lý ở phòng: có cáp nối hai ổ mạng vào cùng switch (dây patch thừa cắm hai đầu) hay switch mini tự mua đấu vòng không.',
      'Nếu loop ở access switch: cách ly cổng nghi ngờ theo lệnh của cấp trên/quy trình — ngắt một đầu là hết storm, nhưng phải ghi lại cổng nào đã ngắt vào ticket.',
    ],
    outputTitle: 'Access switch tầng 2 — `show logging` và bảng MAC',
    output: `SW-ACC2# show logging | include MACFLAP|SPANTREE|LOOP
%SW_MATM-4-MACFLAP_NOTIF: Host 001e.c9a1.4f20 in vlan 10 is flapping between port Gi1/0/24 and port Gi1/0/1
%SW_MATM-4-MACFLAP_NOTIF: Host 001e.c9a1.4f20 in vlan 10 is flapping between port Gi1/0/24 and port Gi1/0/1
%SPANTREE-2-BLOCK_PNP_LOOP: Blocked port Gi1/0/24 on vlan 10 due to loop detected.

! Bảng MAC tại một thời điểm chỉ giữ MỘT entry cho MAC/VLAN.
! Bằng chứng flapping là entry này nhảy cổng giữa các lần đọc + log MACFLAP lặp lại ở trên.
SW-ACC2# show mac address-table address 001e.c9a1.4f20   (đọc lúc 14:06:10)
   10    001e.c9a1.4f20    DYNAMIC     Gi1/0/24
SW-ACC2# show mac address-table address 001e.c9a1.4f20   (đọc lại lúc 14:06:25)
   10    001e.c9a1.4f20    DYNAMIC     Gi1/0/1`,
    diagnosis: [
      'Cùng một MAC bị học luân phiên ở hai cổng (entry trong bảng MAC nhảy cổng giữa các lần đọc, log MACFLAP lặp lại) = MAC flapping, dấu hiệu kinh điển của vòng lặp lớp 2. Bảng MAC tại một thời điểm chỉ có một entry cho MAC đó — đừng mô tả thành hai dòng cùng lúc.',
      'Cổng `Gi1/0/24` bị STP chặn do phát hiện loop (`BLOCK_PNP_LOOP`) — bằng chứng vòng lặp thật, không phải nghẽn băng thông thông thường.',
      'MAC của gateway lại "nhảy" giữa cổng, khiến các host gửi frame sai hướng liên tục → ping lúc được lúc mất, cảm giác mạng chậm/rớt.',
    ],
    rootCause:
      'Một dây cáp patch thừa tại phòng Kinh doanh được cắm cả hai đầu vào hai ổ trên cùng access switch (user dọn bàn, cắm thử cho gọn). Hai cổng access tạo đường vòng lớp 2; vì cổng vào không có PortFast+BPDU Guard đúng chuẩn nên một khoảng nhiễu broadcast/loop xảy ra trước khi STP chặn cổng.',
    fix: [
      'Rút/gỡ đầu cáp gây loop và dán nhãn "cáp thừa — không cắm" (hoặc thu hồi cáp về kho).',
      'Mở lại cổng sau khi hiện trường sạch: `no shutdown` (và `errdisable recovery cause bpduguard` nếu cổng vào err-disable).',
      'Chuẩn hóa access port: `spanning-tree portfast` + `spanning-tree bpduguard enable` để cổng chứa loop tự err-disable thay vì gây storm.',
      'Xác minh: MAC của gateway ổn định một cổng, log hết MACFLAP trong 5 phút theo dõi, ping gateway liên tục 100 gói không rớt.',
      'Kiểm tra các phòng khác cùng tầng có cáp thừa tương tự không — cùng một thói quen thường lặp lại.',
    ],
    commands: [
      'show logging | include MACFLAP|SPANTREE',
      'show mac address-table',
      'show spanning-tree inconsistentports',
      'show interfaces status err-disabled',
      'spanning-tree bpduguard enable',
      'errdisable recovery cause bpduguard',
    ],
    escalateWhen: [
      'Loop nằm ở distribution/core hoặc ảnh hưởng nhiều VLAN/toàn site → escalate ngay cấp 2, không tự tắt trunk/uplink chưa rõ sơ đồ.',
      'Sau khi cách ly cổng nghi ngờ mà MAC vẫn flapping ở cổng khác → nghi có switch mini tự lắp hoặc lỗi cấu hình STP ở uplink, cần cấp 2 cùng xử lý tại hiện trường.',
      'CPU switch cao kéo dài kèm nhiều log STP → escalate trước khi thử nghiệm thêm trên production.',
    ],
    handover: [
      'Thủ phạm: cáp patch thừa cắm hai đầu tại Gi1/0/1–Gi1/0/24 phòng Kinh doanh; đã gỡ lúc 14:26, MAC ổn định, ping gateway 100/100.',
      'Đã bật BPDU Guard mặc định cho access port của switch này trong ca.',
      'Còn mở: kiểm tra access switch các tầng còn lại có cáp thừa/hệ thống dây tương tự không; nhắc user không tự cắm nối thiết bị mạng cá nhân.',
    ],
    followUps: [
      {
        question: 'Vì sao không reboot ngay access switch?',
        answer:
          'Loop vật lý vẫn còn nguyên sau reboot nên storm quay lại vài giây sau khi lên, lại còn mất log và bảng MAC — mất bằng chứng khoanh vùng. Cách đúng: đọc log → xác định cổng → gỡ vòng vật lý → mới mở cổng lại.',
      },
      {
        question: 'Log nói "blocked port ... due to loop" thì có phải STP đã xử lý xong, khỏi cần làm gì?',
        answer:
          'STP chặn được vòng là tốt nhưng cổng bị chặn đồng nghĩa một đoạn mạng đang mất dự phòng và user có thể đang gián đoạn. Phải tìm và gỡ nguồn vòng vật lý rồi mới khôi phục cổng về trạng thái thiết kế, nếu không lần sau cáp lại cắm sẽ lặp lại sự cố.',
      },
      {
        question: 'MAC flapping khác broadcast storm thế nào?',
        answer:
          'MAC flapping là hiện tượng quan sát được (một MAC học ở nhiều cổng luân phiên) do loop gây ra. Broadcast storm là mức lưu lượng broadcast nhân bản liên tục trong vòng đó. Flapping là dấu hiệu để lần ra storm, không phải hai lỗi độc lập.',
      },
    ],
  },
  {
    id: 'ospf-adjacency',
    code: 'INC-03',
    title: 'OSPF kẹt ở Init / ExStart / 2-Way',
    tags: ['Routing', 'OSPF'],
    priority: 'phai-hoc',
    ticket: {
      reporter: 'Giám sát NOC — alert route mất',
      time: '02:40',
      scope: 'Hai router R1–R2 nối trực tiếp bằng Ethernet tại site mới; toàn mạng còn lại bình thường',
      symptom:
        'Phân hệ mới ở site không học được route từ tổng công ty. R2 không có route tới subnet ERP. Neighbor OSPF không bao giờ lên Full.',
      noise: 'Alert kèm theo "CPU R1 cao 85%" lúc 02:15 — tra log thì thấy CPU cao do một job sao lưu đúng khung giờ đó, đã xong trước sự cố; không bám vào chi tiết này mà tập trung trạng thái neighbor.',
    },
    first5: [
      'Đọc trạng thái hiện tại: `show ip ospf neighbor` — trạng thái đang kẹt (Init/ExStart/2-Way) quyết định hướng kiểm tra, đừng cấu hình lại mò mẫm.',
      'Đối chiếu interface hai đầu: `show ip ospf interface GigabitEthernet0/0` — subnet/mask, hello/dead, network type, priority, MTU.',
      'Kiểm tra lớp dưới: ping trực tiếp IP hai đầu trên cùng link; nếu ping không thông thì quên OSPF, xử lý cáp/VLAN trước.',
      'Đọc log: `show logging | include OSPF` và nếu cần `debug ip ospf events` trong thời gian ngắn có kiểm soát (debug nặng CPU, tắt ngay sau khi lấy mẫu).',
      'Với 2-Way: nhìn cột Pri — cả hai cùng 0 trên mạng broadcast là nguyên nhân kinh điển không bầu được DR.',
    ],
    outputTitle: 'Hai trạng thái hay gặp — output mẫu để đối chiếu',
    output: `R1# show ip ospf neighbor
Neighbor ID     Pri   State           Dead Time   Address         Interface
2.2.2.2           0   2-WAY/DROTHER   00:00:32    10.0.12.2       GigabitEthernet0/0

R1# show ip ospf interface GigabitEthernet0/0
  Internet Address 10.0.12.1/30, Area 0
  Network Type BROADCAST, Cost: 1
  Timer intervals configured, Hello 10, Dead 40
  Priority 0, Designated Router (ID) 0.0.0.0, Backup Designated Router (ID) 0.0.0.0

! Đối chiếu 3 trạng thái kẹt:
! INIT     : router ĐÃ nhận Hello của neighbor, nhưng chưa thấy Router ID của MÌNH
!            trong danh sách neighbor của Hello nhận được (đối phương chưa nghe thấy mình)
!            -> nghi ACL chặn Hello chiều mình gửi đi, sai subnet/mask, lệch area/auth ở một chiều
! ExStart  : đã qua 2-Way nhưng kẹt thương lượng master/slave gửi DBD
!            -> nghi MTU hai đầu khác nhau (DBD bị drop), kiểm MTU interface
! 2-WAY    : hai DROTHER dừng ở đây là BÌNH THƯỜNG trên broadcast;
!            bất thường khi cả hai đều Pri 0 (không ai làm DR) hoặc đặt sai network-type`,
    diagnosis: [
      'Output thật của case: cả R1 và R2 đều `Priority 0` trên mạng BROADCAST → không bầu được DR/BDR (`Designated (ID) 0.0.0.0`) → hai DROTHER không bao giờ trao đổi DBD/LSA để lên Full.',
      'Phân biệt với Init: Init nghĩa là mình đã nhận Hello của neighbor nhưng chưa thấy Router ID của mình trong danh sách neighbor của Hello đó — tức đối phương chưa nghe thấy Hello của mình. Khi kẹt Init, nhìn hướng Hello mình gửi đi bị chặn (ACL chặn multicast 224.0.0.5 chiều ra, mask/area/auth lệch một chiều), không phải priority.',
      'Phân biệt với ExStart: nếu kẹt ở ExStart, so MTU hai đầu và kiểm tra packet DBD bị drop do MTU lệch — với `ip ospf mtu-ignore` chỉ dùng sau khi đã hiểu nguyên nhân, không bật đại để "qua mặt" lỗi.',
    ],
    rootCause:
      'Script dựng site mới đặt `ip ospf priority 0` cho cả hai router (copy template từ router spoke). Trên link Ethernet point-to-point thực tế nhưng khai báo BROADCAST, không có DR nên adjacency dừng ở 2-WAY/DROTHER vĩnh viễn.',
    fix: [
      'Chọn một cách sửa theo thiết kế: (a) đặt lại ưu tiên, ví dụ R1 `ip ospf priority 1` để bầu DR; hoặc (b) khai báo đúng bản chất link: `ip ospf network point-to-point` trên cả hai đầu (khi đó không bầu DR).',
      'Sau khi sửa cấu hình, đưa adjacency về sạch: `clear ip ospf process` trên router vừa sửa (có phối hợp, báo trước vì route sẽ rút tạm thời), hoặc chờ bầu cử lại khi interface reset.',
      'Xác minh trình tự: `show ip ospf neighbor` lên Full, `show ip route` có route tới subnet ERP, ping thông qua OSPF.',
    ],
    commands: [
      'show ip ospf neighbor',
      'show ip ospf interface',
      'show ip interface brief',
      'ip ospf network point-to-point',
      'ip ospf priority 1',
      'clear ip ospf process',
    ],
    escalateWhen: [
      'Đã đúng priority/network-type/MTU/hello-dead/area/auth mà vẫn kẹt Init/ExStart → escalate cấp 2 kèm `debug ip ospf events`/`debug ip ospf packet` đã lọc trong khung giờ ngắn.',
      'Nghi ACL/firewall chặn multicast 224.0.0.5 hoặc unicast Hello giữa hai đầu → phối hợp cấp 2/quản lý thay vì tự mở ACL trên production.',
      'Adjacency chập chờn lên/xuống liên tục (flap) kèm log interface → có thể là lỗi vật lý/link không ổn định, escalate để kiểm tra hiện trường.',
    ],
    handover: [
      'Nguyên nhân: cả hai router Pri 0 trên link broadcast, không bầu DR. Đã đổi R1–R2 sang point-to-point lúc 03:05, adjacency Full, route ERP học được.',
      'Còn mở: sửa template dựng site (bỏ priority 0 mặc định cho link hai router) và rà soát các site đã dựng bằng template này.',
      'Theo dõi flap 1 giờ: nếu lại rớt, kiểm tra vật lý link và log interface trước khi đụng OSPF.',
    ],
    followUps: [
      {
        question: '2-Way có phải lúc nào cũng là lỗi không?',
        answer:
          'Không. Hai DROTHER trên mạng broadcast dừng ở 2-Way là bình thường — chúng chỉ đồng bộ LSA với DR/BDR. 2-Way thành lỗi khi không có DR nào để lên Full (cả hai Pri 0) tại thời điểm cần adjacency trực tiếp, hoặc network-type khai báo sai bản chất link.',
      },
      {
        question: 'Vậy sửa bằng cách nào nhanh nhất: priority hay point-to-point?',
        answer:
          'Link chỉ có đúng hai router thì `ip ospf network point-to-point` là sửa đúng bản chất, bỏ bầu DR thừa. Nếu link là LAN thật có nhiều thiết bị tương lai thì đặt priority hợp lệ và để bầu DR. Chọn theo thiết kế site, không chọn theo thói quen gõ lệnh.',
      },
      {
        question: 'Vì sao không bật `ip ospf mtu-ignore` ngay khi kẹt ExStart?',
        answer:
          'Đó là che triệu chứng chứ không sửa nguyên nhân (MTU hai đầu khác nhau, DBD bị drop). Bật đại có thể đưa LSA qua nhưng để lại rủi ro phân mảnh/frag với traffic khác. Chỉ dùng khi đã xác định MTU lệch là có chủ đích và được cấp 2 duyệt; cách sạch là thống nhất MTU hai đầu.',
      },
    ],
  },
  {
    id: 'pat-exhaustion',
    code: 'INC-04',
    title: 'PAT hết cổng ra Internet',
    tags: ['NAT/PAT', 'Internet edge'],
    priority: 'phai-hoc',
    ticket: {
      reporter: 'Helpdesk — nhiều nhân viên tầng 3',
      time: '10:20',
      scope: 'Tầng 3 qua cùng một router biên; tầng 2 dùng router biên khác, bình thường',
      symptom:
        'Rải rác user không mở được website mới (báo lỗi timeout), nhưng tab trình duyệt đã mở từ trước vẫn dùng được. Ping 8.8.8.8 vẫn thông.',
      noise: 'Một máy bị báo "chậm do tải file lớn" — thực tế máy khác trong cùng tầng cũng lỗi tương tự cùng thời điểm; đừng kết luận theo một máy mà kiểm tra tổng quan bảng NAT.',
    },
    first5: [
      'Khoanh phạm vi: nhiều user cùng tầng/cùng router biên, lỗi xuất hiện rải rác theo thời gian → nghi tài nguyên dùng chung cạn (bảng NAT), không phải một host.',
      'Giải thích triệu chứng "tab cũ vẫn chạy, tab mới timeout": phiên cũ đã có entry NAT sẵn; mở kết nối mới cần cấp cổng mới trong PAT.',
      'Đọc `show ip nat statistics`: tổng số translation hiện tại, peak, misses, số hết hạn. Lưu ý PAT tái dùng cùng một cổng nguồn cho các đích khác nhau nên tổng translation qua một IP có thể vượt 64K — giới hạn thật phụ thuộc thiết bị, bộ nhớ, timeout và cặp đích; con số cần so là mức translation thực tế của thiết bị này so với peak/misses, không phải trần cứng 65535.',
      'Đọc `show ip nat translations | count` đếm nhanh số dòng; `show ip nat translations verbose` để xem tuổi phiên (age) tìm các phiên treo lâu bất thường.',
      'Kiểm tra CPU/memory router biên (`show processes cpu`) trước khi kết luận chỉ hết cổng.',
    ],
    outputTitle: 'Router biên tầng 3 — `show ip nat statistics` (output rút gọn minh họa theo định dạng IOS)',
    output: `R-EDGE3# show ip nat statistics
Total active translations: 63984 (0 static, 63984 dynamic; 63984 extended)
Peak translations: 64511, occurred 00:12:44 ago
Outside interfaces:
  GigabitEthernet0/1
Inside interfaces:
  GigabitEthernet0/0
Hits: 182440311  Misses: 902117
Expired translations: 4102233
Dynamic mappings:
-- Inside Source
[Id] 1, access-list 10, pool PATPOOL1, refcount 63984
 pool PATPOOL1: netmask 255.255.255.248
        start 203.0.113.10  end 203.0.113.10
        type generic, total addresses 1, allocated 1 (100%), misses 902117

R-EDGE3# show ip nat translations | count
63984`,
    diagnosis: [
      'Một IP inside global duy nhất `203.0.113.10` gánh ~64K translation đồng thời, peak 64511 và `misses` rất cao. PAT về nguyên lý tái dùng được cùng cổng nguồn cho các đích khác nhau nên tổng translation qua một IP có thể vượt 64K; nhưng trên thiết bị này, với tập đích/timeout hiện tại, mức ~64K đã là vùng cạn thực tế — bằng chứng là misses tăng và kết nối mới bị từ chối, không phải một trần cứng 65535.',
      'Số `Misses` cao và user mới không mở được kết nối mới đúng với "PAT không còn cổng để cấp" — trong khi phiên cũ/ICMP ping vẫn có entry nên vẫn chạy, khớp triệu chứng ticket.',
      'Chưa vội kết luận CPU: phải đối chiếu `show processes cpu` — nếu CPU thấp thì gốc rễ là hết cổng, không phải router quá tải xử lý.',
    ],
    rootCause:
      'Toàn bộ tầng 3 (hơn 300 host, nhiều ứng dụng chat/luồng dài giữ phiên TCP) đều NAT qua đúng một IP public duy nhất. IDLE timeout mặc định giữ phiên lâu trong khi số phiên dài hạn tích lũy, đến cao điểm sáng thì bảng cổng cạn.',
    fix: [
      'Biện pháp tức thời có duyệt: bổ sung IP public thứ hai vào pool NAT phía biên (`ip nat pool PATPOOL1 203.0.113.10 203.0.113.11 netmask 255.255.255.248` — netmask là của subnet chứa pool, ở đây /29; không dùng /32 cho dải hai địa chỉ) và trỏ rule hiện tại sang pool — cần cấp IP từ kho IP theo quy trình, không tự ý dùng IP chưa được cấp.',
      'Rút ngắn thận trọng timeout phiên treo bất thường sau khi xem tuổi phiên thực tế, tránh cắt phiên nghiệp vụ đang chạy (ví dụ `ip nat translations tcp-timeout` giảm dần có theo dõi).',
      'Không `clear ip nat translation *` giữa giờ cao điểm trừ khi được duyệt — sẽ cắt toàn bộ phiên đang chạy của tầng.',
      'Xác minh: số translation phân bổ đều trên 2 IP, `show ip nat statistics` peak giảm áp lực mỗi IP, mở thử kết nối mới từ nhiều host liên tục thông.',
      'Lên kế hoạch dài hạn: tách pool theo nhóm (user/server), đặt ngưỡng cảnh báo Zabbix ở 80% số cổng/IP để phát hiện trước khi cạn.',
    ],
    commands: [
      'show ip nat statistics',
      'show ip nat translations',
      'show ip nat translations verbose',
      'ip nat pool PATPOOL1 203.0.113.10 203.0.113.11 netmask 255.255.255.248',
      'show processes cpu',
    ],
    escalateWhen: [
      'Cần cấp thêm IP public hoặc đổi thiết kế NAT pool → escalate cấp 2/vận hành IP, vì đụng kho IP và routing biên.',
      'Sau khi thêm IP mà vẫn cạn nhanh → nghi leak phiên do thiết bị/ứng dụng giữ kết nối vô hạn hoặc tấn công quét cổng; escalate để soi NetFlow/top talker.',
      'Router biên CPU/memory bất thường kèm nat → có thể là sự cố thiết bị, escalate ngay thay vì chỉ thêm IP.',
    ],
    handover: [
      'Nguyên nhân: một IP PAT gánh ~64K phiên lúc 10:20. Đã bổ sung IP thứ hai vào pool lúc 10:47 (theo duyệt của cấp 2), kết nối mới thông lại, theo dõi peak mỗi IP.',
      'Còn mở: cảnh báo Zabbix ở ngưỡng 80% cổng/IP; rà soát các phiên tuổi cao bất thường và cân nhắc tách pool user/server; đánh giá phương án chuyển router biên sang thiết bị chịu tải NAT lớn hơn.',
    ],
    followUps: [
      {
        question: 'Ping 8.8.8.8 vẫn được thì sao còn hết cổng?',
        answer:
          'ICMP echo dùng identifier thay cho port và các phiên ping cũ đã có entry. Hết cổng PAT chủ yếu chặn việc tạo phiên TCP/UDP mới — đúng hiện tượng tab cũ chạy, kết nối mới timeout.',
      },
      {
        question: 'Vì sao không `clear ip nat translation *` để giải phóng ngay?',
        answer:
          'Lệnh đó cắt toàn bộ phiên đang chạy của hàng trăm user cùng lúc — đổi một sự cố rải rác thành gián đoạn diện rộng. Chỉ dùng trong bảo trì có duyệt; giờ cao điểm thì thêm dung lượng pool và thu hồi phiên treo có chọn lọc.',
      },
      {
        question: 'Một IP public cấp được bao nhiêu cổng PAT chính xác?',
        answer:
          'Không có một con số cứng cho mọi trường hợp. Cổng nguồn là 16-bit, nhưng PAT tái dùng cùng một cổng nguồn cho các đích khác nhau (khác IP/cổng đích) nên tổng translation qua một IP public có thể vượt 64K. Giới hạn thật phụ thuộc thiết bị, bộ nhớ bảng NAT, timeout và phân bố đích. Vì vậy vận hành theo translation thực tế và misses ghi nhận được (ví dụ cảnh báo ở 80% mức peak đã từng gây lỗi), không lấy 65535 làm mốc an toàn.',
      },
    ],
  },
  {
    id: 'wifi-intermittent',
    code: 'INC-05',
    title: 'Wi-Fi chập chờn ở phòng họp',
    tags: ['Wireless', 'Access'],
    priority: 'nen-hoc',
    ticket: {
      reporter: 'Thư ký phòng họp tầng 5',
      time: '15:30',
      scope: 'Chỉ phòng họp tầng 5; các phòng khác bình thường',
      symptom:
        'Cuộc họp từ 15:30 bị rớt Wi-Fi liên tục, gọi video giật. Cùng lúc đó lướt web điện thoại ở hành lang ngoài phòng họp lại bình thường.',
      noise: 'Có ý kiến "chắc do tổng công ty nhiều người dùng Wi-Fi" — nhưng tầng khác cùng số người dùng lại ổn; cần kiểm chứng bằng sóng đo tại phòng họp thay vì suy đoán lưu lượng chung.',
    },
    first5: [
      'Tách lớp: cắm dây tạm tại phòng họp (hoặc đứng cạnh AP dùng máy test) — nếu có dây ổn định thì loại trừ WAN/ISP/application, tập trung tầng RF/access.',
      'Đọc trạng thái client tại chỗ: SSID, kênh, Signal %, tốc độ đàm phán (`netsh wlan show interfaces` trên Windows — lưu ý netsh không có trường RSSI chuẩn trên nhiều bản Windows, RSSI/SNR lấy từ ứng dụng đo sóng hoặc từ WLC). Sóng rất yếu + SNR thấp = vấn đề sóng, không phải xác thực.',
      'Trên hệ thống quản lý AP/WLC: phòng họp đang bám AP nào, kênh và công suất AP đó, số client, lịch sử roam của client bị ảnh hưởng.',
      'Kiểm tra AP vật lý: đèn nguồn, vị trí lắp đặt so với sơ đồ, có bị che bởi tường/trang trí mới thêm vào phòng không.',
      'Hỏi thêm yếu tố con người: khoảng 20 người họp là "bình thường" của phòng, có thiết bị phát sóng khác (điểm phát cá nhân, lò vi sóng khu pantry sát vách) mới xuất hiện buổi họp này không.',
    ],
    outputTitle: 'Máy test tại phòng họp — `netsh wlan show interfaces` (Windows), RSSI đo bằng app/WLC, và bảng AP',
    output: `C:\\> netsh wlan show interfaces

    Name                   : Wi-Fi
    SSID                   : CORP-CONF
    State                  : connected
    Channel                : 6
    Receive rate (Mbps)    : 6.5
    Transmit rate (Mbps)   : 6.5
    Signal                 : 28%
    Profile                : CORP-CONF

! RSSI đo bằng ứng dụng đo sóng/WLC tại cùng vị trí: -82 dBm (netsh không in trường RSSI chuẩn)

! AP lân cận đo được từ phòng họp:
AP-F5-CORRIDOR   ch 6   RSSI -74 dBm   clients 41
AP-F5-CONF       ch 6   RSSI -83 dBm   clients 3   <- AP trong phòng, đã lâu không restart
AP-F6-CONF       ch 1   RSSI -79 dBm   clients 28`,
    diagnosis: [
      'RSSI −82 dBm rất yếu, SNR suy ra thấp, tốc độ đàm phán tụt về 6.5 Mbps — client đang vật lộn ở mức tối thiểu của chuẩn, khớp triệu chứng video giật/rớt.',
      'AP trong phòng (`AP-F5-CONF`) chỉ có 3 client dù nằm ngay trong phòng, trong khi AP hành lang xa hơn lại đo được sóng mạnh hơn và gánh 41 client — dấu hiệu AP phòng họp bị suy yếu/công suất thấp hoặc bị che chắn, client "sticky" sai chỗ.',
      'Ba AP cùng vùng phủ dùng kênh 1 và 6 chồng lấn trong dải 2.4 GHz — nhiễu đồng kênh làm giảm chất lượng, đặc biệt khi phòng họp là điểm tập trung đông người.',
    ],
    rootCause:
      'AP trong phòng họp bị lắp sau tủ/trang trí decor của phòng (che chắn sóng) và công suất phát đang ở mức thấp do template cũ; đồng thời dải 2.4 GHz tại khu vực dùng trùng kênh 6 với AP hành lang. Kết quả: vùng phủ trong phòng yếu và nhiễu, client bám AP hành lang qua tường ở RSSI −82 dBm.',
    fix: [
      'Tạm thời ổn định cuộc họp: chuyển client quan trọng sang 5 GHz nếu thiết bị hỗ trợ (ít nhiễu kênh hơn và thường có kênh sạch), hoặc cắm dây tạm cho máy chủ trì cuộc họp.',
      'Kiểm tra hiện trường AP: dời AP ra vị trí thoáng đúng thiết kế phủ sóng, kiểm tra nguồn PoE/đèn trạng thái; chỉ restart AP sau khi đã ghi nhận trạng thái để loại trừ treo máy — restart không sửa vị trí che chắn.',
      'Chỉnh kế hoạch kênh/công suất 2.4 GHz theo nguyên tắc 1/6/11 không chồng lấn và giảm power tại điểm đã phủ dày; ưu tiên dẫn khách đủ thiết bị sang 5 GHz.',
      'Xác minh lại tại bàn họp xa nhất: RSSI mục tiêu thường ≥ −65 dBm, SNR ≥ 25 dB, tốc độ đàm phán cao ổn định, gọi thử video 10 phút không rớt.',
      'Ghi nhận vào hồ sơ RF của tầng: vị trí AP sau decor phải cập nhật sơ đồ phủ sóng, tránh lặp lại khi trang trí phòng.',
    ],
    commands: [
      'netsh wlan show interfaces',
      'netsh wlan show networks mode=bssid',
      'show ap summary (Cisco WLC AireOS)',
      'show client detail 0050.7966.1234 (Cisco WLC AireOS)',
    ],
    escalateWhen: [
      'Nhiều AP cùng suy yếu hoặc WLC báo lỗi hàng loạt → escalate cấp 2/vận hành WLAN, có thể là lỗi controller/uplink AP.',
      'Đo sóng tại chỗ vẫn xấu sau khi chỉnh kênh/công suất và vị trí → đề xuất khảo sát RF chuyên sâu (RF survey) thay vì chỉnh mò nhiều lần.',
      'Nghi có thiết bị phát sóng trái phép (rogue AP/hotspot) gây nhiễu → escalate theo quy trình an ninh, không tự tịch thu thiết bị của user.',
    ],
    handover: [
      'Nguyên nhân: AP phòng họp bị che sau decor + công suất thấp, kênh 2.4 GHz trùng với AP hành lang. Đã chuyển AP ra vị trí thoáng, chỉnh kênh/công suất, máy test đạt −61 dBm, họp lại từ 16:10 ổn định.',
      'Còn mở: cập nhật sơ đồ RF tầng 5; khảo sát lại các phòng họp khác có decor che AP tương tự; cân nhắc tắt SSID 2.4 GHz cho thiết bị hỗ trợ 5 GHz.',
    ],
    followUps: [
      {
        question: 'Chưa xác thực được Wi-Fi, vậy 802.1X có liên quan không?',
        answer:
          'Trường hợp này client đã `connected` được SSID nhưng sóng yếu — lỗi nằm dưới lớp xác thực. 802.1X/RADIUS chỉ vào cuộc khi client không qua được bước xác thực (lặp đi lặp lại ở màn hình đăng nhập, bị đá ra ở authenticated phase). Phân biệt "không vào được mạng" với "vào được nhưng sóng yếu" ngay từ đầu để không sửa nhầm tầng.',
      },
      {
        question: 'Vì sao không restart AP ngay bước đầu?',
        answer:
          'Restart có thể cứu AP treo nhưng ở đây bằng chứng chỉ ra che chắn + kênh trùng — restart xong vẫn yếu. Ngoài ra restart làm mất trạng thái khách đang kết nối và mất dữ liệu chẩn đoán. Chỉ restart sau khi đã ghi nhận trạng thái và có căn cứ nghi treo máy.',
      },
      {
        question: 'RSSI bao nhiêu là đủ dùng?',
        answer:
          'Không có một con số duy nhất cho mọi ứng dụng, nhưng thực tế vận hành: quanh −65 dBm trở lên là vùng phủ tốt cho data/video thông thường, −75 dBm đã bắt đầu kém và dễ rớt tốc độ, −82 dBm như case này là vùng "chết" dù vẫn báo connected. Luôn đo kèm SNR và tốc độ đàm phán thay vì nhìn một chỉ số.',
      },
    ],
  },
  {
    id: 'dhcp-vlan',
    code: 'INC-06',
    title: 'DHCP chết theo một VLAN',
    tags: ['LAN', 'DHCP', 'SVI'],
    priority: 'phai-hoc',
    ticket: {
      reporter: 'Nhân viên mới báo cáo qua helpdesk IT',
      time: '08:05',
      scope: 'VLAN 20 (phòng Kế toán mới chuyển chỗ); VLAN 10 (Kinh doanh) lấy IP bình thường',
      symptom:
        'Máy mới cắm ở phòng Kế toán nhận địa chỉ 169.254.x.x, không vào được mạng nội bộ. Máy cũ ở VLAN 10 cắm thử tại cùng bàn lấy IP bình thường.',
      noise: 'Phòng Kế toán vừa chuyển bàn hôm qua nên nhiều người nghi "cắm nhầm dây" — nhưng máy cũ cắm tại chính bàn đó vẫn lấy IP đúng VLAN 10, nên yếu tố bàn/dây không giải thích được khác biệt theo VLAN.',
    },
    first5: [
      'Đọc IP thực tế tại máy lỗi: `ipconfig /all` — xác nhận APIPA 169.254.x.x nghĩa là DHCP Discover không nhận được Offer/ACK, chứ không phải lỗi DNS/ứng dụng.',
      'Khoanh phạm vi theo VLAN (chỉ VLAN 20) rồi mới theo physical: kiểm tra máy này thuộc access VLAN nào (`show vlan brief`, `show interfaces switchport`).',
      'Ping gateway VLAN 20 từ chính máy lỗi/host cùng VLAN — gateway ping được chứng minh L2 tới SVI thông, vấn đề nằm ở đường DHCP thay vì cáp/VLAN chết.',
      'Tại L3 switch/router của VLAN 20: `show ip interface brief`, `show ip interface vlan 20` — tìm SVI có `ip helper-address` trỏ tới DHCP server không.',
      'Tại DHCP server: `show ip dhcp binding` đếm binding theo subnet — VLAN 20 không có binding mới trong khi VLAN 10 vẫn cấp bình thường sẽ xác nhận Discover từ VLAN 20 không tới được server.',
    ],
    outputTitle: 'L3 switch — cấu hình SVI VLAN 20 sau khi đổi phòng',
    output: `SW-L3# show ip interface brief
Vlan10   192.168.10.1     YES manual   up                    up
Vlan20   192.168.20.1     YES manual   up                    up

SW-L3# show running-config interface Vlan20
interface Vlan20
 ip address 192.168.20.1 255.255.255.0
 no shutdown
! (thiếu dòng ip helper-address)

SW-L3# show running-config interface Vlan10
interface Vlan10
 ip address 192.168.10.1 255.255.255.0
 ip helper-address 192.168.1.50
 no shutdown

DHCP-SRV# show ip dhcp binding | include 192.168.20.
! (không có dòng nào — VLAN 20 chưa từng nhận binding trong buổi sáng)`,
    diagnosis: [
      'Máy nhận APIPA + SVI VLAN 20 up/up, ping gateway được → L1/L2 tới SVI ổn; lỗi nằm đúng ở bước chuyển DHCP broadcast qua router.',
      'DHCP Discover là broadcast lớp 2 — dừng ở biên VLAN nếu không có relay. SVI VLAN 20 thiếu `ip helper-address 192.168.1.50` trong khi VLAN 10 có, khớp 100% với hiện tượng "chết theo một VLAN".',
      'DHCP server không có binding cho 192.168.20.0/24 xác nhận server không hề nhận được Discover từ VLAN này, loại trừ lỗi pool cạn (pool cạn vẫn nhận Discover và log khác).',
    ],
    rootCause:
      'Khi dựng lại VLAN 20 cho phòng Kế toán chuyển chỗ, kỹ thuật tạo mới SVI Vlan20 nhưng quên thêm dòng `ip helper-address` trỏ về DHCP server 192.168.1.50. Broadcast DHCP không qua được router nên client tự gán APIPA.',
    fix: [
      'Thêm relay tại SVI VLAN 20: `ip helper-address 192.168.1.50`; nếu DHCP server nằm cùng VLAN hỗ trợ thì không cần helper — ở đây server ở VLAN khác nên bắt buộc.',
      'Ép client xin lại IP: `ipconfig /release` rồi `ipconfig /renew` (hoặc rút/cắm lại cáp) để gửi Discover mới.',
      'Xác minh ba lớp bằng chứng: máy nhận đúng dải 192.168.20.x kèm gateway/DNS, `show ip dhcp binding` xuất hiện binding 192.168.20.x, ping gateway và ra Internet thông.',
      'Rà soát SVI của mọi VLAN hiện có helper-address nhất quán, bổ sung vào checklist dựng VLAN mới để không lặp lại lỗi quên relay.',
    ],
    commands: [
      'ipconfig /all',
      'ipconfig /release',
      'ipconfig /renew',
      'show ip interface vlan 20',
      'ip helper-address 192.168.1.50',
      'show ip dhcp binding',
    ],
    escalateWhen: [
      'Đã có helper-address đúng mà server vẫn không nhận Discover → escalate cấp 2 để kiểm tra ACL UDP/67-68, DHCP server/pool và đường truyền đa VLAN.',
      'Nhiều VLAN cùng mất DHCP sau một thay đổi cấu hình lớn → escalate ngay, có thể là lỗi SVI/trunk toàn cục chứ không còn là một relay bị quên.',
      'Cần cấp IP tĩnh tạm cho máy nghiệp vụ quan trọng trong lúc chờ → xin duyệt cấp 2/helpdesk, không tự ý gán IP trùng pool động.',
    ],
    handover: [
      'Nguyên nhân: SVI Vlan20 thiếu `ip helper-address 192.168.1.50` sau khi dựng lại VLAN. Đã bổ sung 08:19, máy Kế toán nhận 192.168.20.x, binding xuất hiện trên DHCP server, vào mạng bình thường.',
      'Còn mở: bổ sung bước kiểm tra helper-address vào checklist dựng VLAN; rà SVI các VLAN khác trên switch này.',
      'Không còn tồn đọng: các máy đã tự nhận APIPA cần renew lại — đã hướng dẫn user đầu ca.',
    ],
    followUps: [
      {
        question: 'Vì sao không phát IP tĩnh cho cả phòng Kế toán cho chắc?',
        answer:
          'Gán tĩnh hàng loạt tạo nợ quản trị: trùng IP khi máy di chuyển, sai gateway/DNS theo VLAN, khó truy vết. IP tĩnh chỉ là workaround tạm cho từng máy nghiệp vụ quan trọng đã được duyệt trong lúc chờ sửa gốc rễ (relay).',
      },
      {
        question: 'APIPA 169.254.x.x tự nó đã nói lên nguyên nhân chưa?',
        answer:
          'Mới nói DHCP thất bại ở phía client, chưa nói vì sao. Cùng một triệu chứng APIPA có thể do sai VLAN access, trunk thiếu VLAN, relay thiếu, pool hết, hoặc DHCP server chết — output tại SVI và DHCP server mới khoanh đúng nguyên nhân trong case này.',
      },
      {
        question: 'Đặt `ip helper-address` ở đâu, trên switch access hay L3 switch đều được?',
        answer:
          'Đặt trên interface L3 đóng vai trò gateway của VLAN đó (SVI hoặc cổng routed) — nơi broadcast DHCP cần qua để rời broadcast domain. Đặt trên access port thuần L2 không có tác dụng vì switch L2 không relay broadcast lên L3.',
      },
    ],
  },
]

export function scenarioById(id: string): ScenarioCase | undefined {
  return SCENARIOS.find((item) => item.id === id)
}
