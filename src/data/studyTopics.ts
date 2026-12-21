export type StudyTopicId =
  | 'switch'
  | 'route'
  | 'ospf'
  | 'service'
  | 'secure'
  | 'ts'
  | 'auto'

export type StudyVisualId =
  | 'mac-flow'
  | 'vlan-ports'
  | 'vlan-route'
  | 'native-mismatch'
  | 'stp-roles'
  | 'stp-guard'
  | 'etherchannel'
  | 'wlan-arch'
  | 'route-order'
  | 'ad-table'
  | 'static-types'
  | 'ipv6-route'
  | 'hsrp'
  | 'ospf-states'
  | 'ospf-dr'
  | 'ospf-check'
  | 'ospf-cost'
  | 'dhcp-dora'
  | 'dns-flow'
  | 'nat-types'
  | 'syslog'
  | 'qos-phb'
  | 'acl-types'
  | 'acl-place'
  | 'l2-security'
  | 'aaa'
  | 'vpn'
  | 'ts-web'
  | 'ts-flow'
  | 'sdn-planes'
  | 'rest-crud'
  | 'json-shape'
  | 'cfg-tools'

export type StudyTip = {
  title: string
  fact: string
}

export type StudyDrillKind = 'stp' | 'route' | 'ospf'

export type StudySection = {
  id: string
  label: string
  lead: string
  visual: StudyVisualId
  facts: string[]
  learn: StudyTip[]
  field: StudyTip[]
  commands?: string[]
  drill?: StudyDrillKind
}

export type StudyTopic = {
  id: StudyTopicId
  step: number
  nav: string
  title: string
  subtitle: string
  sections: StudySection[]
}

export const STUDY_TOPICS: StudyTopic[] = [
  {
    id: 'switch',
    step: 3,
    nav: 'Switching',
    title: 'Switching',
    subtitle: 'VLAN · STP · EtherChannel',
    sections: [
      {
        id: 'mac',
        label: 'MAC',
        lead: 'Switch học **source MAC**, rồi chuyển frame theo bảng MAC.',
        visual: 'mac-flow',
        facts: [
          'Frame vào cổng: ghi **source MAC → cổng đó**.',
          'Dest MAC đã biết: chuyển đúng cổng. **Unknown unicast** thì flood.',
          'Broadcast và multicast cũng flood, trừ khi có lọc riêng.',
          'Aging mặc định khoảng **300 giây**.',
        ],
        learn: [
          { title: 'Học source, chuyển dest', fact: 'Đừng đảo hai việc này khi phỏng vấn.' },
          { title: 'Flood không phải lỗi', fact: 'Unknown unicast lần đầu là bình thường.' },
        ],
        field: [
          { title: 'Cùng VLAN mới thấy nhau L2', fact: 'Khác VLAN thì switch không chuyển frame trực tiếp.' },
          { title: 'MAC nhảy cổng', fact: 'Cáp loop hoặc host đổi cổng. Xem STP và bảng MAC.' },
        ],
        commands: ['show mac address-table', 'show mac address-table dynamic', 'clear mac address-table dynamic'],
      },
      {
        id: 'vlan',
        label: 'VLAN',
        lead: '**Access** = 1 VLAN, untagged. **Trunk** = nhiều VLAN, **802.1Q**.',
        visual: 'vlan-ports',
        facts: [
          'VLAN = **broadcast domain L2**. Subnet = biên **L3**.',
          'Normal range VLAN: **1–1005**. VLAN 1 là default.',
          'Voice VLAN: data untagged, voice tagged trên cùng access port.',
          'Hai VLAN nói chuyện với nhau cần **router** hoặc **SVI**.',
        ],
        learn: [
          { title: 'Access gắn host', fact: 'switchport mode access · switchport access vlan 10' },
          { title: 'Inter-VLAN', fact: 'Router-on-a-stick hoặc SVI trên L3 switch.' },
        ],
        field: [
          { title: 'Host không ping gateway', fact: 'Sai VLAN access, SVI down, hoặc sai IP/mask.' },
          { title: 'VLAN không qua switch kia', fact: 'Thiếu VLAN trên switch, hoặc trunk không allow VLAN đó.' },
        ],
        commands: [
          'show vlan brief',
          'show interfaces switchport',
          'switchport mode access',
          'switchport access vlan 10',
          'switchport voice vlan 20',
        ],
      },
      {
        id: 'trunk',
        label: 'Trunk',
        lead: 'Trunk mang nhiều VLAN. **Native VLAN** đi **untagged**. Hai đầu phải khớp.',
        visual: 'native-mismatch',
        facts: [
          '802.1Q gắn VLAN ID **12 bit** vào frame tagged.',
          'Native mặc định **VLAN 1**. Nên đổi, ví dụ **999**.',
          'Native mismatch: frame untagged bị xếp nhầm VLAN.',
          'Allowed VLAN list hai đầu cũng phải khớp.',
        ],
        learn: [
          { title: 'DTP', fact: 'Nên khóa mode: switchport mode trunk. Đừng để dynamic nếu không cần.' },
          { title: 'CDP cảnh báo', fact: 'Native mismatch thường hiện trên CDP.' },
        ],
        field: [
          { title: 'Một VLAN chết trên trunk', fact: 'Xem allowed list và VLAN có tồn tại hai đầu.' },
          { title: 'Đổi native', fact: 'Đổi cả hai đầu trong cùng cửa sổ thay đổi.' },
        ],
        commands: [
          'show interfaces trunk',
          'switchport mode trunk',
          'switchport trunk native vlan 999',
          'switchport trunk allowed vlan 10,20,30',
        ],
      },
      {
        id: 'stp',
        label: 'STP',
        lead: 'Rapid PVST+ bầu **root bridge**, rồi chọn Root / Designated / Alternate.',
        visual: 'stp-roles',
        facts: [
          'Root bridge: **Bridge ID** thấp nhất. BID = priority + MAC. Priority mặc định **32768**.',
          'Root port: cổng có cost thấp nhất về root, mỗi switch không phải root có 1.',
          'Designated port: 1 cổng forward trên mỗi segment.',
          'RSTP state: **Discarding → Learning → Forwarding**.',
          'PortFast: cổng host lên Forwarding ngay. Bật kèm **BPDU Guard**.',
        ],
        learn: [
          { title: 'root primary', fact: 'spanning-tree vlan 10 root primary thường hạ priority xuống 24576.' },
          { title: 'Cost thấp hơn thắng', fact: '1G cost 4, 100M cost 19 theo thang short mặc định.' },
        ],
        field: [
          { title: 'Root sai chỗ', fact: 'Switch access thành root vì priority mặc định và MAC thấp.' },
          { title: 'Cổng err-disable', fact: 'BPDU Guard nhận BPDU trên PortFast. Tắt nguồn BPDU rồi recover.' },
        ],
        commands: [
          'show spanning-tree',
          'show spanning-tree vlan 10',
          'spanning-tree mode rapid-pvst',
          'spanning-tree vlan 10 root primary',
          'spanning-tree portfast',
          'spanning-tree bpduguard enable',
        ],
        drill: 'stp',
      },
      {
        id: 'guard',
        label: 'Guard',
        lead: 'PortFast cho host. Guard giữ STP khỏi bị kéo root hoặc loop im lặng.',
        visual: 'stp-guard',
        facts: [
          '**BPDU Guard**: nhận BPDU trên PortFast → err-disable.',
          '**BPDU Filter**: ngừng gửi/nhận BPDU. Dễ tạo loop nếu dùng sai.',
          '**Root Guard**: nhận BPDU superior → root-inconsistent, không thành root port.',
          '**Loop Guard**: mất BPDU trên cổng root/alternate → loop-inconsistent.',
        ],
        learn: [
          { title: 'PortFast chỉ cổng host', fact: 'Không bật PortFast trên uplink switch-switch.' },
          { title: 'Root Guard ở distribution', fact: 'Chặn switch access tự xưng root.' },
        ],
        field: [
          { title: 'Cổng root-inconsistent', fact: 'Có switch phía dưới đang gửi BPDU tốt hơn root hiện tại.' },
          { title: 'Loop Guard', fact: 'Cáp một chiều hoặc đối tác ngừng gửi BPDU.' },
        ],
        commands: [
          'spanning-tree guard root',
          'spanning-tree guard loop',
          'show spanning-tree inconsistentports',
        ],
      },
      {
        id: 'ether',
        label: 'EtherChannel',
        lead: 'Gộp nhiều link thành một. CCNA dùng **LACP**.',
        visual: 'etherchannel',
        facts: [
          'LACP: **Active** chủ động, **Passive** chỉ trả lời. Passive–Passive không lên.',
          'PAgP: Desirable / Auto. On–On là bundle tĩnh, không thương lượng.',
          'Hai đầu phải cùng speed, duplex, access/trunk, native, allowed VLAN.',
          'STP coi EtherChannel là **một** cổng logic.',
        ],
        learn: [
          { title: 'Active–Active hoặc Active–Passive', fact: 'Ít nhất một đầu Active.' },
          { title: 'L3 EtherChannel', fact: 'no switchport rồi gắn IP trên Port-channel.' },
        ],
        field: [
          { title: 'Bundle không lên', fact: 'Lệch mode LACP, lệch trunk, hoặc một link suspend.' },
          { title: 'Load không đều', fact: 'Hash theo MAC/IP. Một flow vẫn đi một link.' },
        ],
        commands: [
          'interface range GigabitEthernet0/1-2',
          'channel-group 1 mode active',
          'show etherchannel summary',
          'show lacp neighbor',
        ],
      },
      {
        id: 'wlan',
        label: 'WLAN',
        lead: 'AP phát SSID. Nhiều AP thì **WLC** quản lý tập trung.',
        visual: 'wlan-arch',
        facts: [
          'Lightweight AP nối WLC bằng **CAPWAP**.',
          'AP thường cắm **access** hoặc **trunk**, tùy local/flex.',
          'WLC hay dùng **LAG** để gom uplink.',
          'CDP là Cisco. LLDP là chuẩn mở. Cả hai tìm neighbor L2.',
        ],
        learn: [
          { title: 'Autonomous vs lightweight', fact: 'Autonomous tự cấu hình. Lightweight nhận config từ WLC.' },
          { title: 'GUI WLAN', fact: 'Tạo WLAN, gắn SSID, chọn WPA2 PSK, interface/VLAN.' },
        ],
        field: [
          { title: 'Client không vào SSID', fact: 'Sai PSK, sai VLAN, AP chưa join WLC, DHCP fail.' },
          { title: 'Neighbor không thấy', fact: 'CDP/LLDP bị tắt trên cổng hoặc thiết bị không hỗ trợ.' },
        ],
        commands: ['show cdp neighbors', 'show lldp neighbors', 'show ap summary'],
      },
    ],
  },
  {
    id: 'route',
    step: 4,
    nav: 'Routing',
    title: 'Định tuyến',
    subtitle: 'Longest match · AD · HSRP',
    sections: [
      {
        id: 'table',
        label: 'Bảng route',
        lead: 'Router chọn **longest prefix**, rồi **AD thấp**, rồi **metric thấp**.',
        visual: 'route-order',
        facts: [
          'Bảng route có code, prefix, mask, AD, metric, next hop, outgoing interface.',
          '**Gateway of last resort** là default route đang dùng.',
          'Default **0.0.0.0/0** chỉ thắng khi không có prefix cụ thể hơn.',
          'AD chỉ so khi **cùng prefix length**.',
        ],
        learn: [
          { title: 'Đọc show ip route', fact: 'O = OSPF, S = static, C = connected, L = local.' },
          { title: 'Local route', fact: 'L là địa chỉ IP của chính interface, /32.' },
        ],
        field: [
          { title: 'Ping được nhưng sai đường', fact: 'Có prefix ngắn hơn hoặc default đang kéo traffic.' },
          { title: 'Recursive lookup', fact: 'Next hop phải resolve được ra interface ra.' },
        ],
        commands: ['show ip route', 'show ip route 10.1.1.8', 'show ip protocols'],
        drill: 'route',
      },
      {
        id: 'ad',
        label: 'AD',
        lead: 'AD đo độ tin nguồn route. Số **nhỏ hơn** được ưu tiên.',
        visual: 'ad-table',
        facts: [
          'Connected **0**, Static **1**, eBGP **20**, EIGRP **90**.',
          'OSPF **110**, RIP **120**, EIGRP external **170**, iBGP **200**.',
          'AD không phải metric. OSPF metric là **cost**.',
          'Floating static: static có AD cao hơn route động, làm dự phòng.',
        ],
        learn: [
          { title: 'Thuộc 6 số chính', fact: '0 · 1 · 20 · 90 · 110 · 120.' },
          { title: 'Floating static', fact: 'ip route ... 130 để thua OSPF AD 110.' },
        ],
        field: [
          { title: 'Static đè OSPF', fact: 'Static AD 1 thắng OSPF dù đường xấu hơn.' },
          { title: 'Hai nguồn cùng prefix', fact: 'Xem AD trước, đừng nhìn metric khác protocol.' },
        ],
        commands: ['show ip route', 'show ip protocols'],
      },
      {
        id: 'static',
        label: 'Static',
        lead: 'Static route: network, host **/32**, default, hoặc floating.',
        visual: 'static-types',
        facts: [
          'Network route: ip route 10.1.2.0 255.255.255.0 10.1.1.2',
          'Host route: prefix **/32**.',
          'Default: ip route 0.0.0.0 0.0.0.0 next-hop',
          'IPv6 static dùng prefix, ví dụ ipv6 route 2001:db8:2::/64 next-hop.',
        ],
        learn: [
          { title: 'Exit interface vs next hop', fact: 'Point-to-point có thể chỉ exit interface. Ethernet nên có next hop.' },
          { title: 'IPv6 cần ipv6 unicast-routing', fact: 'Router không forward IPv6 nếu thiếu lệnh này.' },
        ],
        field: [
          { title: 'Static không vào bảng', fact: 'Next hop không reachable, hoặc sai mask.' },
          { title: 'Default thiếu', fact: 'Site chỉ có connected. Ra Internet cần default hoặc học từ ISP.' },
        ],
        commands: [
          'ip route 0.0.0.0 0.0.0.0 203.0.113.1',
          'ip route 10.1.2.0 255.255.255.0 10.1.1.2',
          'ipv6 unicast-routing',
          'show ipv6 route',
        ],
      },
      {
        id: 'ipv6',
        label: 'IPv6',
        lead: 'IPv6 **128 bit**. LAN thường **/64**. Link-local **FE80::/10** luôn có.',
        visual: 'ipv6-route',
        facts: [
          'GUA **2000::/3**, ULA **FC00::/7**, multicast **FF00::/8**.',
          'Không có broadcast. Neighbor discovery dùng multicast.',
          'SLAAC: host tự lấy prefix từ RA. DHCPv6 có thể cấp thêm DNS.',
          'Rút gọn: bỏ số 0 đầu, một lần **::** cho chuỗi 0 liên tiếp.',
        ],
        learn: [
          { title: 'Một :: thôi', fact: '2001:db8::1 hợp lệ. Hai lần :: thì sai.' },
          { title: 'Link-local để next hop', fact: 'Routing IPv6 hay dùng FE80 của neighbor làm next hop.' },
        ],
        field: [
          { title: 'IPv4 chạy, IPv6 chết', fact: 'Thiếu ipv6 unicast-routing, sai prefix, hoặc RA bị chặn.' },
          { title: 'Ping IPv6', fact: 'ping 2001:db8::1 hoặc ping ipv6 ...' },
        ],
        commands: ['show ipv6 interface brief', 'show ipv6 route', 'ipv6 address 2001:db8:1::1/64'],
      },
      {
        id: 'hsrp',
        label: 'HSRP',
        lead: 'FHRP cho host một **virtual gateway**. Một router Active, một Standby.',
        visual: 'hsrp',
        facts: [
          'Host trỏ default gateway vào **virtual IP**, không vào IP thật của một router.',
          'HSRP priority mặc định **100**. Số cao hơn thắng.',
          'Preempt mặc định **tắt**. Router cũ Active giữ vai dù priority thấp hơn.',
          'Hello **3s**, hold **10s**. VRRP là chuẩn mở, khái niệm tương tự.',
        ],
        learn: [
          { title: 'Cùng group, cùng VIP', fact: 'Hai router cùng standby group và virtual IP.' },
          { title: 'Track uplink', fact: 'Mất WAN thì giảm priority để failover.' },
        ],
        field: [
          { title: 'Host mất gateway', fact: 'VIP sai, HSRP không cùng VLAN, hoặc cả hai router down.' },
          { title: 'Không failback', fact: 'Preempt tắt. Active cũ không lấy lại vai.' },
        ],
        commands: [
          'standby 1 ip 10.1.10.1',
          'standby 1 priority 110',
          'standby 1 preempt',
          'show standby brief',
        ],
      },
    ],
  },
  {
    id: 'ospf',
    step: 5,
    nav: 'OSPF',
    title: 'OSPF',
    subtitle: 'Neighbor · DR · cost',
    sections: [
      {
        id: 'states',
        label: 'State',
        lead: 'Neighbor đi **Down → Init → 2-Way → ExStart → Exchange → Loading → Full**.',
        visual: 'ospf-states',
        facts: [
          'Init: nhận Hello, chưa thấy RID của mình trong Hello đó.',
          '2-Way: hai bên thấy nhau. DR/BDR bầu ở đây trên mạng broadcast.',
          'Full: LSDB đã đồng bộ.',
          'DROTHER với DROTHER dừng ở **2-Way**. Đó là bình thường.',
        ],
        learn: [
          { title: 'Point-to-point không bầu DR', fact: 'Hai router P2P lên Full với nhau.' },
          { title: 'Hello/Dead mặc định', fact: 'Broadcast và P2P: Hello **10**, Dead **40**.' },
        ],
        field: [
          { title: 'Kẹt ExStart', fact: 'Nghi **MTU mismatch**.' },
          { title: 'Không thấy neighbor', fact: 'Cùng subnet, area, timer, auth. Không passive. Không ACL chặn 224.0.0.5.' },
        ],
        commands: ['show ip ospf neighbor', 'show ip ospf interface'],
      },
      {
        id: 'dr',
        label: 'DR/BDR',
        lead: 'Priority cao hơn thắng. Hòa thì **Router ID** cao hơn. Priority **0** không làm DR/BDR.',
        visual: 'ospf-dr',
        facts: [
          'Chỉ bầu trên multi-access: Ethernet, không bầu trên P2P.',
          'Bầu cử **không preempt**. DR đang sống thì giữ vai.',
          'RID: lệnh router-id → loopback cao nhất → interface up cao nhất.',
          'Multicast: **224.0.0.5** mọi OSPF, **224.0.0.6** DR/BDR.',
        ],
        learn: [
          { title: 'Đổi RID', fact: 'clear ip ospf process sau khi đổi router-id.' },
          { title: 'Priority 0', fact: 'Router vẫn Full với DR/BDR, không thành DR.' },
        ],
        field: [
          { title: 'DR nằm ở spoke', fact: 'Priority mặc định 1, RID cao thắng. Nên chỉnh priority trên hub.' },
          { title: 'Hai DR', fact: 'Hai bên không thấy nhau: VLAN, ACL, hoặc khác subnet.' },
        ],
        commands: [
          'router-id 1.1.1.1',
          'ip ospf priority 0',
          'show ip ospf interface GigabitEthernet0/0',
        ],
        drill: 'ospf',
      },
      {
        id: 'config',
        label: 'Config',
        lead: 'Single-area OSPFv2: process, RID, network hoặc ip ospf trên interface.',
        visual: 'ospf-cost',
        facts: [
          'network 10.1.1.0 0.0.0.255 area 0 dùng **wildcard**.',
          'Cost = reference bandwidth / interface bandwidth. Mặc định ref **100 Mbps**.',
          '1G và 100M cùng cost 1 nếu chưa đổi auto-cost reference-bandwidth.',
          'passive-interface: vẫn quảng bá subnet, không gửi Hello.',
        ],
        learn: [
          { title: 'Process ID local', fact: 'Hai đầu không cần cùng process ID. Area phải khớp.' },
          { title: 'Area 0', fact: 'CCNA single-area: mọi router cùng area, thường area 0.' },
        ],
        field: [
          { title: 'Thiếu subnet', fact: 'Interface up nhưng không khớp network/wildcard, hoặc thiếu ip ospf area.' },
          { title: 'Default từ OSPF', fact: 'default-information originate trên router có default route.' },
        ],
        commands: [
          'router ospf 1',
          'router-id 1.1.1.1',
          'network 10.1.1.0 0.0.0.255 area 0',
          'passive-interface GigabitEthernet0/1',
          'show ip ospf interface brief',
          'show ip route ospf',
        ],
      },
      {
        id: 'check',
        label: 'Neighbor',
        lead: 'Hai router không lên neighbor: kiểm tra L3 trước, rồi OSPF.',
        visual: 'ospf-check',
        facts: [
          'Cùng subnet và mask. Ping unicast trước.',
          'Cùng area, Hello/Dead, authentication, stub flag.',
          'Không để cổng user thành passive nếu cần neighbor.',
          'ACL không được chặn OSPF protocol **89** / multicast 224.0.0.5.',
        ],
        learn: [
          { title: 'Thứ tự kiểm', fact: 'Interface up → ping → OSPF enabled → area/timer/auth → MTU.' },
          { title: '2-Way chưa phải lỗi', fact: 'Hai DROTHER trên Ethernet dừng ở 2-Way.' },
        ],
        field: [
          { title: 'Một bên Full một bên Init', fact: 'Hello một chiều: ACL, VLAN, hoặc unicast bị lọc.' },
          { title: 'MTU', fact: 'Kẹt ExStart/Exchange. Khớp ip mtu hai đầu.' },
        ],
        commands: [
          'show ip interface brief',
          'show ip ospf neighbor',
          'show ip ospf interface',
          'show ip protocols',
        ],
      },
    ],
  },
  {
    id: 'service',
    step: 6,
    nav: 'Dịch vụ',
    title: 'IP Services',
    subtitle: 'DHCP · NAT · NTP · Syslog',
    sections: [
      {
        id: 'dhcp',
        label: 'DHCP',
        lead: 'DORA: **Discover → Offer → Request → ACK**.',
        visual: 'dhcp-dora',
        facts: [
          'Discover và Request thường là **broadcast**.',
          'Offer mang IP, mask, gateway, DNS, lease.',
          'Server khác subnet: **ip helper-address** trên cổng gateway.',
          'APIPA **169.254.0.0/16** nghĩa là DHCP thất bại.',
        ],
        learn: [
          { title: 'Pool loại trừ gateway', fact: 'ip dhcp excluded-address trước khi tạo pool.' },
          { title: 'Relay', fact: 'Helper đặt trên interface nhận Discover từ client.' },
        ],
        field: [
          { title: 'Một VLAN không có IP', fact: 'Sai access VLAN, SVI down, helper thiếu, pool hết.' },
          { title: 'Windows ipconfig', fact: '169.254.x.x: kiểm tra DHCP trước khi đổ lỗi DNS.' },
        ],
        commands: [
          'show ip dhcp binding',
          'show ip dhcp pool',
          'ip helper-address 10.1.1.10',
          'ip dhcp excluded-address 10.1.10.1',
        ],
      },
      {
        id: 'dns',
        label: 'DNS',
        lead: 'DNS đổi tên thành IP. Query thường **UDP/53**. Zone transfer **TCP/53**.',
        visual: 'dns-flow',
        facts: [
          'Client hỏi resolver. Resolver hỏi tiếp nếu chưa cache.',
          'Không có DNS: ping IP được, mở tên miền thất bại.',
          'Router có thể làm DNS client: ip name-server, ip domain lookup.',
        ],
        learn: [
          { title: 'Tách DNS và routing', fact: 'Ping 8.8.8.8 được mà nslookup fail là DNS.' },
          { title: 'DHCP đẩy DNS', fact: 'dns-server trong pool DHCP.' },
        ],
        field: [
          { title: 'Chỉ một số tên lỗi', fact: 'Record thiếu hoặc split DNS. Không phải cả đường mạng chết.' },
          { title: 'Timeout DNS', fact: 'ACL/firewall chặn UDP/53 hoặc DNS server down.' },
        ],
        commands: ['nslookup example.com', 'ip name-server 8.8.8.8'],
      },
      {
        id: 'nat',
        label: 'NAT',
        lead: 'Inside local → inside global. PAT dùng chung một IP public bằng **port**.',
        visual: 'nat-types',
        facts: [
          'Inside local: IP thật trong LAN. Inside global: IP sau NAT.',
          'Static NAT: 1–1. Dynamic NAT: lấy từ pool. PAT / overload: nhiều host, một IP.',
          'Cổng LAN: ip nat inside. Cổng WAN: ip nat outside.',
          'ACL xác định traffic nào được dịch.',
        ],
        learn: [
          { title: 'PAT là mặc định đi Internet', fact: 'ip nat inside source list 1 interface GigabitEthernet0/0 overload' },
          { title: 'Static cho server', fact: 'ip nat inside source static 10.1.10.10 203.0.113.10' },
        ],
        field: [
          { title: 'LAN không ra Internet', fact: 'Thiếu default route, thiếu ip nat inside/outside, ACL NAT sai.' },
          { title: 'Xem translation', fact: 'show ip nat translations và statistics.' },
        ],
        commands: [
          'show ip nat translations',
          'show ip nat statistics',
          'ip nat inside',
          'ip nat outside',
        ],
      },
      {
        id: 'ntp',
        label: 'NTP',
        lead: 'NTP đồng bộ giờ. Log, cert, ACL theo giờ đều cần giờ đúng.',
        visual: 'syslog',
        facts: [
          'UDP **123**. Stratum thấp hơn gần nguồn giờ hơn.',
          'Client: ntp server x.x.x.x. Có thể vừa client vừa server.',
          'Giờ lệch làm log khó đối chiếu và chứng chỉ TLS lỗi.',
        ],
        learn: [
          { title: 'show ntp status', fact: 'Xem synchronized và stratum.' },
          { title: 'Timezone', fact: 'clock timezone và summer-time nếu cần giờ địa phương.' },
        ],
        field: [
          { title: 'Log sai giờ', fact: 'Kiểm NTP trước khi kết luận sự cố theo timestamp.' },
          { title: 'NTP không lên', fact: 'ACL UDP/123, sai server, hoặc chưa có route tới NTP.' },
        ],
        commands: ['ntp server 10.1.1.10', 'show ntp status', 'show ntp associations'],
      },
      {
        id: 'monitor',
        label: 'SNMP · Syslog',
        lead: 'SNMP hỏi thiết bị. Syslog đẩy log. Severity **0** nặng nhất, **7** debug.',
        visual: 'syslog',
        facts: [
          'SNMP manager hỏi agent. MIB là cây OID. Trap do agent gửi.',
          'SNMPv2c dùng community. SNMPv3 có auth và priv.',
          'Syslog severity: 0 Emergency → 7 Debugging.',
          'logging host, logging trap, service timestamps log datetime.',
        ],
        learn: [
          { title: 'Thuộc 0–7', fact: '0 Emerg, 1 Alert, 2 Crit, 3 Error, 4 Warning, 5 Notice, 6 Info, 7 Debug.' },
          { title: 'Đừng để debug lâu', fact: 'Severity 7 nặng CPU. Tắt sau khi lấy mẫu.' },
        ],
        field: [
          { title: 'Không thấy log', fact: 'Sai logging host, ACL UDP/514, hoặc severity lọc quá cao.' },
          { title: 'SNMP timeout', fact: 'Sai community/user, ACL UDP/161, hoặc agent tắt.' },
        ],
        commands: ['show logging', 'logging host 10.1.1.20', 'show snmp'],
      },
      {
        id: 'qos',
        label: 'QoS · SSH',
        lead: 'QoS xử lý từng hop: classify, mark, queue. Quản trị thiết bị dùng **SSH**.',
        visual: 'qos-phb',
        facts: [
          'Classification: nhận diện traffic. Marking: DSCP/CoS.',
          'Queuing và congestion management xếp hàng khi nghẽn.',
          'Policing drop/remark khi vượt. Shaping làm chậm để khớp rate.',
          'SSH: hostname, domain, crypto key, ip ssh version 2, transport input ssh.',
          'TFTP UDP/69. FTP TCP/21 điều khiển, TCP/20 dữ liệu.',
        ],
        learn: [
          { title: 'Voice cần delay thấp', fact: 'Mark EF / DSCP 46 là pattern hay gặp.' },
          { title: 'Tắt Telnet', fact: 'line vty · transport input ssh · login local.' },
        ],
        field: [
          { title: 'SSH không vào', fact: 'Thiếu key RSA, user local, hoặc vty còn telnet-only / ACL.' },
          { title: 'Copy IOS', fact: 'TFTP/FTP hoặc USB. Kiểm reachability tới server trước.' },
        ],
        commands: [
          'crypto key generate rsa modulus 2048',
          'ip ssh version 2',
          'line vty 0 4',
          'transport input ssh',
          'login local',
        ],
      },
    ],
  },
  {
    id: 'secure',
    step: 7,
    nav: 'Bảo mật',
    title: 'Security',
    subtitle: 'ACL · L2 · AAA · VPN',
    sections: [
      {
        id: 'concepts',
        label: 'Khái niệm',
        lead: 'Threat khai thác **vulnerability**. Exploit là cách tấn công. Mitigation là cách giảm rủi ro.',
        visual: 'aaa',
        facts: [
          'Threat: tác nhân hoặc sự kiện gây hại. Vulnerability: điểm yếu.',
          'Security program: awareness, training, physical access control.',
          'Password policy: độ dài, phức tạp, xoay vòng, không dùng lại.',
          'MFA, certificate, biometric là phương án thay mật khẩu đơn.',
        ],
        learn: [
          { title: 'Least privilege', fact: 'User và thiết bị chỉ đủ quyền cần làm việc.' },
          { title: 'Defense in depth', fact: 'Nhiều lớp: physical, identity, ACL, endpoint.' },
        ],
        field: [
          { title: 'Tài khoản dùng chung', fact: 'Không truy vết được. Mỗi người một user.' },
          { title: 'Cổng console', fact: 'Physical access vào console thường bypass mật khẩu VTY nếu không khóa.' },
        ],
      },
      {
        id: 'device',
        label: 'Device access',
        lead: 'Khóa thiết bị: enable secret, user local, SSH, không để Telnet.',
        visual: 'aaa',
        facts: [
          'enable secret mạnh hơn enable password.',
          'service password-encryption che mật khẩu dạng 7, không phải mã hóa mạnh.',
          'username ... secret ... rồi login local trên console/VTY.',
          'Quản trị cloud-managed vẫn cần tài khoản và MFA.',
        ],
        learn: [
          { title: 'Local trước AAA', fact: 'Lab nhỏ dùng local. Mạng thật dùng TACACS+/RADIUS.' },
          { title: 'Banner', fact: 'banner motd cảnh báo truy cập trái phép.' },
        ],
        field: [
          { title: 'Mất enable secret', fact: 'Cần password recovery theo đúng quy trình thiết bị.' },
          { title: 'VTY mở toang', fact: 'Không có login, hoặc transport input all.' },
        ],
        commands: [
          'enable secret ...',
          'username admin secret ...',
          'service password-encryption',
          'line vty 0 4',
          'login local',
        ],
      },
      {
        id: 'acl',
        label: 'ACL',
        lead: 'Standard chỉ source. Extended match source, dest, protocol, port.',
        visual: 'acl-types',
        facts: [
          'Standard **1–99** và **1300–1999**. Extended **100–199** và **2000–2699**.',
          'Wildcard **0** = phải khớp, **1** = bỏ qua.',
          'Cuối ACL luôn có **implicit deny**.',
          'Standard đặt gần **destination**. Extended đặt gần **source**.',
        ],
        learn: [
          { title: 'Named ACL', fact: 'ip access-list extended WEB-IN dễ sửa hơn numbered.' },
          { title: 'in / out', fact: 'in = vào interface. out = rời interface.' },
        ],
        field: [
          { title: 'ACL chặn nhầm', fact: 'Standard đặt gần source sẽ chặn luôn đích khác.' },
          { title: 'Hit count', fact: 'show access-lists. Không gỡ ACL để thử khi đang sự cố.' },
        ],
        commands: [
          'access-list 10 permit 192.168.10.0 0.0.0.255',
          'ip access-list extended WEB-IN',
          'ip access-group WEB-IN in',
          'show access-lists',
        ],
      },
      {
        id: 'place',
        label: 'Chỗ đặt ACL',
        lead: 'Extended gần source để drop sớm. Standard gần dest vì chỉ nhìn source.',
        visual: 'acl-place',
        facts: [
          'Một interface, một hướng, một ACL IPv4.',
          'Thứ tự ACE từ trên xuống. Match đầu tiên thắng.',
          'Permit cần thiết phải đứng trước deny rộng.',
          'ACL không lọc traffic do chính router tạo ra theo cùng cách như transit, tùy loại.',
        ],
        learn: [
          { title: 'Viết từ cụ thể đến rộng', fact: 'Host trước, subnet sau, any cuối.' },
          { title: 'Explicit deny log', fact: 'deny ip any any log để thấy hit, nếu volume cho phép.' },
        ],
        field: [
          { title: 'Sửa ACL đang chạy', fact: 'Named ACL + sequence. Tránh xóa cả ACL trên production.' },
          { title: 'Quản trị bị khóa', fact: 'Luôn giữ đường vào SSH từ jump host trước khi apply.' },
        ],
        commands: ['show ip interface GigabitEthernet0/0', 'show access-lists'],
      },
      {
        id: 'l2sec',
        label: 'L2 security',
        lead: 'Port security khóa MAC. DHCP snooping và DAI chặn DHCP/ARP giả.',
        visual: 'l2-security',
        facts: [
          'Port security: giới hạn MAC trên access port. Violation mặc định **shutdown**.',
          'Sticky học MAC rồi ghi vào config.',
          'DHCP snooping: cổng lên server/uplink là **trusted**. Cổng host untrusted.',
          'DAI kiểm ARP dựa bảng DHCP snooping. Cần snooping trước.',
        ],
        learn: [
          { title: 'Violation', fact: 'protect drop im. restrict drop + log. shutdown err-disable.' },
          { title: 'Uplink trusted', fact: 'Quên ip dhcp snooping trust trên uplink thì DHCP Offer bị drop.' },
        ],
        field: [
          { title: 'Cổng err-disable', fact: 'show interfaces status err-disabled. Tìm MAC lạ rồi recover.' },
          { title: 'Client không nhận DHCP', fact: 'Snooping bật nhưng thiếu trusted port.' },
        ],
        commands: [
          'switchport port-security',
          'switchport port-security maximum 2',
          'switchport port-security mac-address sticky',
          'ip dhcp snooping',
          'ip dhcp snooping trust',
          'show port-security interface',
        ],
      },
      {
        id: 'aaa',
        label: 'AAA · VPN',
        lead: 'AAA: Authentication, Authorization, Accounting. VPN IPsec nối site hoặc user từ xa.',
        visual: 'vpn',
        facts: [
          'Authentication: bạn là ai. Authorization: bạn được làm gì. Accounting: bạn đã làm gì.',
          'RADIUS: UDP 1812/1813, thường cho network access. TACACS+: TCP 49, hay dùng quản trị thiết bị.',
          'Site-to-site: hai gateway IPsec. Remote access: client VPN vào công ty.',
          'IPsec: IKE dựng tunnel, ESP mã hóa và xác thực dữ liệu.',
        ],
        learn: [
          { title: 'TACACS+ tách AAA', fact: 'Cisco hay dùng TACACS+ cho command authorization.' },
          { title: 'WPA2 vs WPA3', fact: 'WPA2 PSK/AES. WPA3 dùng SAE. Không dùng WEP/WPA cũ.' },
        ],
        field: [
          { title: 'Login AAA fail', fact: 'Server down, sai key, hoặc method list không fallback local.' },
          { title: 'VPN lên nhưng không vào LAN', fact: 'Interesting traffic, route, hoặc ACL sau giải mã.' },
        ],
        commands: ['show aaa servers', 'show crypto isakmp sa', 'show crypto ipsec sa'],
      },
    ],
  },
  {
    id: 'ts',
    step: 8,
    nav: 'Sự cố',
    title: 'Troubleshooting',
    subtitle: 'Từ dưới lên · lệnh show',
    sections: [
      {
        id: 'method',
        label: 'Cách làm',
        lead: 'Đi từ dưới lên: cable → interface → VLAN → IP → route → ACL → app.',
        visual: 'ts-flow',
        facts: [
          'Xác định phạm vi: một host, một VLAN, hay cả site.',
          'So với baseline: hôm qua chạy, hôm nay đổi gì.',
          'Một thay đổi một lần. Ghi lại lệnh đã chạy.',
          'Đọc counter và log trước khi reboot hoặc gỡ bảo mật.',
        ],
        learn: [
          { title: 'Bottom-up', fact: 'Physical trước. Đừng debug OSPF khi cổng down.' },
          { title: 'Divide and conquer', fact: 'Ping gateway chia đôi đường: LAN ổn hay chưa.' },
        ],
        field: [
          { title: 'Hỏi user', fact: 'Lỗi từ lúc nào, một máy hay nhiều máy, IP hay tên miền.' },
          { title: 'Đừng tắt ACL để thử', fact: 'Đọc hit count và test từ nguồn được phép.' },
        ],
        commands: [
          'show ip interface brief',
          'show interfaces',
          'show logging',
        ],
      },
      {
        id: 'lan',
        label: 'LAN',
        lead: 'Host không vào mạng: kiểm link, VLAN, IP, gateway.',
        visual: 'vlan-route',
        facts: [
          'Cổng down: cáp, shutdown, speed/duplex, err-disable.',
          'Cổng up nhưng sai VLAN: host vào nhầm broadcast domain.',
          'IP APIPA: DHCP fail.',
          'Ping gateway fail: IP/mask/VLAN/SVI.',
        ],
        learn: [
          { title: 'show vlan brief', fact: 'Cổng access có đúng VLAN không.' },
          { title: 'show interfaces trunk', fact: 'VLAN có đi qua uplink không.' },
        ],
        field: [
          { title: 'Một host lỗi', fact: 'Cáp, NIC, VLAN cổng đó, IP host.' },
          { title: 'Cả VLAN lỗi', fact: 'SVI, DHCP, trunk, STP blocking uplink.' },
        ],
        commands: [
          'show vlan brief',
          'show interfaces status',
          'show interfaces trunk',
          'show spanning-tree vlan 10',
        ],
      },
      {
        id: 'web',
        label: 'Web',
        lead: 'Ping được gateway nhưng không mở web: DNS → route → ACL/NAT → TCP/443.',
        visual: 'ts-web',
        facts: [
          'Ping gateway OK: VLAN, IP, mask, gateway local ổn.',
          'Ping 8.8.8.8 được, tên miền không được: DNS.',
          'Ping IP được, trình duyệt lỗi: TCP, proxy, HTTP/TLS.',
          'HTTPS timeout dù ping IP được: ACL/firewall TCP/443 hoặc dịch vụ chết.',
        ],
        learn: [
          { title: 'ICMP không chứng minh TCP', fact: 'Ping OK vẫn có thể bị chặn 443.' },
          { title: 'Một PC vs mọi PC', fact: 'Một PC: proxy/host firewall. Mọi PC: ACL, NAT, server.' },
        ],
        field: [
          { title: 'Traceroute', fact: 'Xem hop nào dừng. Hop cuối im không luôn là tường lửa.' },
          { title: 'NAT', fact: 'LAN ra Internet: default route + NAT translation.' },
        ],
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
        id: 'cmds',
        label: 'Lệnh',
        lead: 'Thuộc bộ show tối thiểu. Mỗi lệnh trả lời một câu hỏi.',
        visual: 'ts-flow',
        facts: [
          'show ip interface brief: cổng và IP up/down.',
          'show interfaces: counter, duplex, CRC.',
          'show ip route: đường đi.',
          'show ip ospf neighbor: OSPF đã Full chưa.',
          'show access-lists: ACL và hit count.',
        ],
        learn: [
          { title: 'show trước debug', fact: 'debug nặng CPU. Chỉ bật khi đã khoanh vùng.' },
          { title: 'Lưu output', fact: 'Chụp show trước khi sửa, để so sau thay đổi.' },
        ],
        field: [
          { title: 'Interface up/up', fact: 'Layer 1/2 ổn. Đi tiếp IP, VLAN, routing.' },
          { title: 'administratively down', fact: 'Cổng đang shutdown.' },
        ],
        commands: [
          'show ip interface brief',
          'show interfaces',
          'show vlan brief',
          'show interfaces trunk',
          'show ip route',
          'show ip ospf neighbor',
          'show access-lists',
        ],
      },
    ],
  },
  {
    id: 'auto',
    step: 9,
    nav: 'Automation',
    title: 'Automation',
    subtitle: 'API · JSON · controller',
    sections: [
      {
        id: 'why',
        label: 'Vì sao',
        lead: 'Automation giảm cấu hình tay, giữ thiết bị đồng nhất, đổi hàng loạt nhanh hơn.',
        visual: 'cfg-tools',
        facts: [
          'CLI từng hộp dễ lệch config giữa các thiết bị.',
          'Template + biến giúp VLAN, NTP, SNMP giống nhau.',
          'Rollback và kiểm tra tự động giảm lỗi cửa sổ thay đổi.',
        ],
        learn: [
          { title: 'Source of truth', fact: 'Một nơi giữ intended config, rồi đẩy xuống mạng.' },
          { title: 'Idempotent', fact: 'Chạy lại cùng playbook không làm lệch thêm.' },
        ],
        field: [
          { title: 'Đừng tự động hóa cái chưa hiểu', fact: 'Sai template sẽ sai hàng loạt.' },
          { title: 'Lab trước', fact: 'Thử trên thiết bị lab hoặc sandbox.' },
        ],
      },
      {
        id: 'sdn',
        label: 'Controller',
        lead: 'Mạng truyền thống: từng hộp tự control. Controller: control plane tập trung.',
        visual: 'sdn-planes',
        facts: [
          'Data plane chuyển packet. Control plane học đường và chính sách.',
          'Underlay: mạng IP vật lý. Overlay: tunnel logic trên underlay. Fabric: cả hệ thống.',
          'Northbound API: app nói với controller. Southbound: controller nói với thiết bị.',
          'Cisco DNA Center / Catalyst Center là ví dụ controller campus.',
        ],
        learn: [
          { title: 'Tách plane', fact: 'Controller quyết định. Switch/router vẫn forward.' },
          { title: 'API hướng bắc/nam', fact: 'Northbound lên app. Southbound xuống thiết bị.' },
        ],
        field: [
          { title: 'Controller down', fact: 'Thiết bị thường vẫn forward theo state cuối. Đổi config mới thì khó.' },
          { title: 'Underlay chết', fact: 'Overlay cũng chết theo. Sửa underlay trước.' },
        ],
      },
      {
        id: 'rest',
        label: 'REST',
        lead: 'REST dùng HTTP. CRUD map với GET, POST, PUT/PATCH, DELETE.',
        visual: 'rest-crud',
        facts: [
          'GET đọc. POST tạo. PUT thay cả object. PATCH sửa một phần. DELETE xóa.',
          'Auth: Basic, token, API key. HTTPS bắt buộc trên mạng thật.',
          'Mã hóa dữ liệu hay gặp: JSON. Cũng có XML.',
          'HTTP 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found.',
        ],
        learn: [
          { title: 'CRUD', fact: 'Create Read Update Delete.' },
          { title: 'Stateless', fact: 'Mỗi request mang đủ thông tin auth và tài nguyên.' },
        ],
        field: [
          { title: '401 vs 403', fact: '401 chưa xác thực. 403 đã biết bạn nhưng không đủ quyền.' },
          { title: 'Đọc response body', fact: 'Mã HTTP chưa đủ. Xem JSON lỗi.' },
        ],
      },
      {
        id: 'json',
        label: 'JSON',
        lead: 'JSON: object **{}**, array **[]**, string, number, boolean, null.',
        visual: 'json-shape',
        facts: [
          'Key luôn là string trong dấu ngoặc kép.',
          'Object là cặp key:value. Array là danh sách có thứ tự.',
          'JSON không có comment.',
          'Boolean viết true/false, không viết True/False.',
        ],
        learn: [
          { title: 'Đọc từ ngoài vào', fact: 'Tìm key cần lấy, rồi đi vào object/array con.' },
          { title: 'Dấu phẩy', fact: 'Thiếu hoặc thừa dấu phẩy làm JSON invalid.' },
        ],
        field: [
          { title: 'API trả HTML', fact: 'Sai URL hoặc bị redirect login. Không phải JSON.' },
          { title: 'Pretty print', fact: 'Format JSON trước khi đọc payload dài.' },
        ],
      },
      {
        id: 'tools',
        label: 'Ansible · AI',
        lead: 'Ansible đẩy config. Terraform khai báo hạ tầng. AI hỗ trợ vận hành, không thay kiểm tra.',
        visual: 'cfg-tools',
        facts: [
          'Ansible: agentless, YAML playbook, đẩy SSH/API.',
          'Terraform: declarative, state file, plan rồi apply.',
          'Predictive AI: đoán sự cố, baseline, anomaly.',
          'Generative AI: tóm tắt log, gợi ý lệnh. Người vận hành vẫn phải xác minh.',
        ],
        learn: [
          { title: 'Ansible vs Terraform', fact: 'Ansible mạnh cấu hình thiết bị. Terraform mạnh dựng hạ tầng.' },
          { title: 'AI không phải nguồn sự thật', fact: 'Đối chiếu show lệnh và ticket trước khi đổi production.' },
        ],
        field: [
          { title: 'Playbook fail giữa chừng', fact: 'Xem host nào đã đổi. Có rollback không.' },
          { title: 'Terraform state', fact: 'Mất state thì khó map tài nguyên thật.' },
        ],
      },
    ],
  },
]

export function studyTopicById(id: string): StudyTopic | undefined {
  return STUDY_TOPICS.find((topic) => topic.id === id)
}
