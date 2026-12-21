import { useState } from 'react'
import {
  EncapStack,
  HandshakeStrip,
  OsiStack,
  TcpIpMap,
} from '../components/FoundationVisual'
import { RichText } from '../components/RichText'
import {
  CABLE_ISSUES,
  CABLE_TYPES,
  CLIENT_COMMANDS,
  FOUNDATION_SECTIONS,
  IPV6_TYPES,
  NETWORK_GEAR,
  OSI_LAYERS,
  PRIVATE_IPV4,
  TCP_SERVICES,
  TCP_UDP_ROWS,
  TOPOLOGIES,
  UDP_SERVICES,
  VIRT_FACTS,
  WLAN_FACTS,
  type FoundationSectionId,
  type OsiLayer,
  type TransportService,
} from '../data/foundation'

function ServiceList({
  title,
  services,
  tone,
}: {
  title: string
  services: TransportService[]
  tone: 'tcp' | 'udp'
}) {
  return (
    <div>
      <h2 className="text-sm text-mute">{title}</h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {services.map((service) => (
          <li
            key={`${title}-${service.name}-${service.port}`}
            className={`flex min-h-12 items-center justify-between px-4 ${
              tone === 'tcp' ? 'bg-usable' : 'bg-card'
            }`}
          >
            <span>
              <span className="block font-semibold">{service.name}</span>
              <span className="block text-sm text-mute">{service.note}</span>
            </span>
            <span className="serif text-xl">{service.port}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Foundation() {
  const [section, setSection] = useState<FoundationSectionId>('osi')
  const [activeLayer, setActiveLayer] = useState<OsiLayer['number']>(4)
  const layer = OSI_LAYERS.find((item) => item.number === activeLayer) ?? OSI_LAYERS[3]

  return (
    <div>
      <p className="text-sm text-mute">Bước 1 · Nền ngắn</p>
      <h1 className="mt-2 text-3xl font-medium tracking-tight">Nền CCNA</h1>

      <div className="tab-row mt-8" role="tablist" aria-label="Phần nền">
        {FOUNDATION_SECTIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={section === item.id}
            onClick={() => setSection(item.id)}
            className="tab-item"
          >
            {item.label}
          </button>
        ))}
      </div>

      {section === 'osi' ? (
        <section className="mt-10">
          <p className="max-w-2xl text-[15px]">
            <RichText text="OSI **7 lớp**. TCP/IP **4 lớp**. Bấm một lớp để xem PDU, thiết bị, ví dụ." />
          </p>
          <OsiStack active={activeLayer} onSelect={setActiveLayer} />
          <div className="mt-6 bg-lilac px-5 py-5">
            <p className="text-sm text-mute">
              L{layer.number} · {layer.tcpip}
            </p>
            <p className="serif mt-1 text-2xl">{layer.pdu}</p>
            <p className="mt-2">{layer.role}</p>
            <p className="mt-4 text-sm text-mute">Thiết bị</p>
            <p className="mt-1 text-sm">
              {layer.devices.map((device) => (
                <mark key={device} className="mr-2 bg-paper px-1">
                  {device}
                </mark>
              ))}
            </p>
            <p className="mt-3 text-sm text-mute">Ví dụ</p>
            <p className="mt-1 text-sm">
              {layer.examples.map((example) => (
                <mark key={example} className="mr-2 bg-usable px-1">
                  {example}
                </mark>
              ))}
            </p>
          </div>
          <h2 className="mt-10 text-sm text-mute">Map OSI → TCP/IP</h2>
          <TcpIpMap />
          <ul className="mt-8 space-y-3 text-[15px]">
            <li className="fact-line">
              <RichText text="**IP / ICMP / OSPF** ở Network = Internet." />
            </li>
            <li className="fact-line">
              <RichText text="**TCP / UDP** ở Transport. Địa chỉ là **port**." />
            </li>
            <li className="fact-line">
              <RichText text="**VLAN / Ethernet / switch** ở Data Link. Địa chỉ là **MAC**." />
            </li>
            <li className="fact-line">
              <RichText text="**Router / L3 switch** ở Network. **Hub / repeater** ở Physical." />
            </li>
          </ul>
        </section>
      ) : null}

      {section === 'tcp-udp' ? (
        <section className="mt-10">
          <p className="max-w-2xl text-[15px]">
            <RichText text="**TCP** tin cậy, có kết nối. **UDP** nhanh, không handshake." />
          </p>
          <div className="mt-6 max-w-3xl overflow-x-auto">
            <table className="w-full min-w-[320px] text-left text-sm">
              <thead>
                <tr className="text-mute">
                  <th className="py-2 font-medium"> </th>
                  <th className="py-2 font-medium">TCP</th>
                  <th className="py-2 font-medium">UDP</th>
                </tr>
              </thead>
              <tbody>
                {TCP_UDP_ROWS.map((row) => (
                  <tr key={row.label} className="border-t border-line">
                    <th className="py-3 pr-3 font-medium">{row.label}</th>
                    <td className="py-3 pr-3">{row.tcp}</td>
                    <td className="py-3">{row.udp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <ServiceList title="Dịch vụ TCP" services={TCP_SERVICES} tone="tcp" />
            <ServiceList title="Dịch vụ UDP" services={UDP_SERVICES} tone="udp" />
          </div>
          <p className="mt-4 text-sm text-mute">
            DNS query dùng UDP/53. DNS zone transfer dùng TCP/53.
          </p>
          <h2 className="mt-10 text-sm text-mute">TCP three-way handshake</h2>
          <HandshakeStrip />
          <ul className="mt-8 space-y-3 text-[15px]">
            <li className="fact-line">
              <RichText text="Đóng lịch sự: **FIN**. Đóng ngay: **RST**." />
            </li>
            <li className="fact-line">
              <RichText text="Ping dùng **ICMP**, khác TCP/443. Ping được chưa chắc mở web." />
            </li>
          </ul>
        </section>
      ) : null}

      {section === 'encap' ? (
        <section className="mt-10">
          <p className="max-w-2xl text-[15px]">
            <RichText text="Mỗi lớp **bọc thêm header**. PDU đổi tên khi đi xuống." />
          </p>
          <EncapStack />
          <p className="mt-4 text-sm text-mute">Đi xuống: encapsulation. Đi lên: de-encapsulation.</p>
          <div className="mt-8 bg-card px-5 py-5">
            <p className="text-sm text-mute">Nhớ nhanh</p>
            <p className="serif mt-2 text-2xl leading-snug">
              Data → Segment → Packet → Frame → Bits
            </p>
            <p className="mt-3 text-sm">Port ở L4 · IP ở L3 · MAC ở L2</p>
          </div>
        </section>
      ) : null}

      {section === 'lan' ? (
        <section className="mt-10">
          <p className="max-w-2xl text-[15px]">
            <RichText text="Switch học **source MAC**. Unknown unicast và broadcast thì **flood**." />
          </p>
          <h2 className="mt-8 text-sm text-mute">Thiết bị</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {NETWORK_GEAR.map((item) => (
              <li key={item.name} className="bg-card px-4 py-4">
                <p className="font-semibold">{item.name}</p>
                <p className="mt-1 text-sm">{item.fact}</p>
              </li>
            ))}
          </ul>
          <h2 className="mt-10 text-sm text-mute">Topology</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {TOPOLOGIES.map((item) => (
              <li key={item.name} className="bg-lilac px-4 py-4">
                <p className="font-semibold">{item.name}</p>
                <p className="mt-1 text-sm">{item.fact}</p>
              </li>
            ))}
          </ul>
          <h2 className="mt-10 text-sm text-mute">Cáp</h2>
          <ul className="mt-3 space-y-3">
            {CABLE_TYPES.map((item) => (
              <li key={item.name} className="fact-line">
                <p className="font-semibold">{item.name}</p>
                <p className="mt-1 text-sm">
                  <RichText text={item.fact} />
                </p>
              </li>
            ))}
          </ul>
          <h2 className="mt-10 text-sm text-mute">Lỗi interface</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {CABLE_ISSUES.map((item) => (
              <li key={item.name} className="bg-card px-4 py-4">
                <p className="font-semibold">{item.name}</p>
                <p className="mt-1 text-sm">{item.fact}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 bg-usable px-5 py-5">
            <p className="text-sm">
              <RichText text="MAC table mặc định aging khoảng **300 giây** trên Cisco." />
            </p>
            <p className="mt-3 font-mono text-sm">show mac address-table</p>
            <p className="mt-1 font-mono text-sm">show interfaces</p>
          </div>
        </section>
      ) : null}

      {section === 'addr' ? (
        <section className="mt-10">
          <p className="max-w-2xl text-[15px]">
            <RichText text="Private IPv4 **không route** trên Internet. IPv6 **128 bit**, LAN thường **/64**." />
          </p>
          <h2 className="mt-8 text-sm text-mute">RFC 1918</h2>
          <ul className="mt-3 space-y-2">
            {PRIVATE_IPV4.map((item) => (
              <li
                key={item.range}
                className="flex flex-col gap-1 bg-card px-4 py-4 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="serif text-xl">{item.range}</span>
                <span className="text-sm text-mute">{item.note}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-10 text-sm text-mute">Loại địa chỉ IPv6</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {IPV6_TYPES.map((item) => (
              <li key={item.name} className="bg-lilac px-4 py-4">
                <p className="font-semibold">{item.name}</p>
                <p className="mt-1 text-sm">
                  <RichText text={item.fact} />
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-8 bg-card px-5 py-5">
            <p className="font-semibold">Modified EUI-64</p>
            <p className="mt-2 text-sm">
              <RichText text="Lấy MAC 48 bit, chèn **FFFE** vào giữa, đảo bit **U/L**. Prefix **/64** + 64 bit host." />
            </p>
          </div>
          <h2 className="mt-10 text-sm text-mute">Lệnh trên máy client</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-3">
            {CLIENT_COMMANDS.map((item) => (
              <li key={item.os} className="bg-card px-4 py-4">
                <p className="font-semibold">{item.os}</p>
                {item.cmds.map((cmd) => (
                  <p key={cmd} className="mt-1 font-mono text-sm">
                    {cmd}
                  </p>
                ))}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {section === 'wlan' ? (
        <section className="mt-10">
          <p className="max-w-2xl text-[15px]">
            <RichText text="Wi-Fi dùng chung sóng. 2.4 GHz nhớ kênh **1 · 6 · 11**." />
          </p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {WLAN_FACTS.map((item) => (
              <li key={item.name} className="bg-card px-4 py-4">
                <p className="font-semibold">{item.name}</p>
                <p className="mt-1 text-sm">
                  <RichText text={item.fact} />
                </p>
              </li>
            ))}
          </ul>
          <h2 className="mt-10 text-sm text-mute">Ảo hóa</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-3">
            {VIRT_FACTS.map((item) => (
              <li key={item.name} className="bg-lilac px-4 py-4">
                <p className="font-semibold">{item.name}</p>
                <p className="mt-1 text-sm">{item.fact}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  )
}
