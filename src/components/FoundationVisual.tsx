import { ENCAP_STEPS, OSI_LAYERS, type OsiLayer } from '../data/foundation'

export function OsiStack({
  active,
  onSelect,
}: {
  active: OsiLayer['number']
  onSelect: (layer: OsiLayer['number']) => void
}) {
  return (
    <div className="mt-6 grid gap-2">
      {OSI_LAYERS.map((layer) => {
        const selected = layer.number === active
        return (
          <button
            key={layer.number}
            type="button"
            onClick={() => onSelect(layer.number)}
            className={`grid min-h-12 grid-cols-[36px_1fr_auto] items-center gap-3 px-4 text-left ${
              selected ? 'bg-usable' : 'bg-card'
            }`}
          >
            <span className="serif text-xl">{layer.number}</span>
            <span>
              <span className="block font-semibold">{layer.name}</span>
              <span className="block text-sm text-mute">
                {layer.tcpip} · {layer.devices.join(' · ')}
              </span>
            </span>
            <span className="text-sm">{layer.pdu}</span>
          </button>
        )
      })}
    </div>
  )
}

export function TcpIpMap() {
  return (
    <div className="mt-4">
      <div className="mb-2 grid grid-cols-2 gap-2 text-sm text-mute">
        <p>OSI · 7 lớp</p>
        <p>TCP/IP · 4 lớp</p>
      </div>
      <div
        className="grid grid-cols-2 gap-2"
        style={{ gridTemplateRows: 'repeat(7, minmax(40px, auto))' }}
      >
        {OSI_LAYERS.map((layer, index) => (
          <div
            key={layer.number}
            className="flex items-center justify-between bg-card px-3"
            style={{ gridColumn: 1, gridRow: index + 1 }}
          >
            <span>
              {layer.number} {layer.name}
            </span>
            <span className="text-sm text-mute">{layer.pdu}</span>
          </div>
        ))}
        <div
          className="flex items-center justify-between bg-card px-3"
          style={{ gridColumn: 2, gridRow: '1 / 4' }}
        >
          <span className="font-semibold">Application</span>
          <span className="text-sm text-mute">L7–L5</span>
        </div>
        <div
          className="flex items-center justify-between bg-usable px-3"
          style={{ gridColumn: 2, gridRow: 4 }}
        >
          <span className="font-semibold">Transport</span>
          <span className="text-sm text-mute">L4</span>
        </div>
        <div
          className="flex items-center justify-between bg-lilac px-3"
          style={{ gridColumn: 2, gridRow: 5 }}
        >
          <span className="font-semibold">Internet</span>
          <span className="text-sm text-mute">L3</span>
        </div>
        <div
          className="flex items-center justify-between bg-card px-3"
          style={{ gridColumn: 2, gridRow: '6 / 8' }}
        >
          <span className="font-semibold">Network Access</span>
          <span className="text-sm text-mute">L2–L1</span>
        </div>
      </div>
    </div>
  )
}

export function HandshakeStrip() {
  const steps = [
    { label: 'SYN', sub: 'Client → Server' },
    { label: 'SYN-ACK', sub: 'Server → Client' },
    { label: 'ACK', sub: 'ESTABLISHED' },
  ]

  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {steps.map((step, index) => (
        <div
          key={step.label}
          className={`min-h-14 min-w-[120px] flex-1 px-3 py-2 text-center ${
            index === 0 ? 'bg-lilac' : index === 1 ? 'bg-usable' : 'bg-network'
          }`}
        >
          <p className="font-semibold">{step.label}</p>
          <p className="text-xs text-mute">{step.sub}</p>
        </div>
      ))}
    </div>
  )
}

export function EncapStack() {
  return (
    <div className="mt-4 space-y-2">
      {ENCAP_STEPS.map((step, index) => (
        <div
          key={step.pdu}
          className={`px-3 py-3 ${
            index === 0 ? 'bg-card' : index === 4 ? 'bg-lilac' : 'bg-usable'
          }`}
          style={{
            marginLeft: `${index * 8}px`,
            marginRight: `${index * 8}px`,
          }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-semibold">
              {step.pdu} · {step.layer}
            </p>
            <p className="text-sm">{step.address}</p>
          </div>
          <p className="mt-1 text-sm text-mute">{step.add}</p>
        </div>
      ))}
    </div>
  )
}
