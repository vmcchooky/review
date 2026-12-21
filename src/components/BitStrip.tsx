import { ipv4Octets, octetToBits, type SubnetOk } from '../lib/subnet'

type BitStripProps = {
  result: SubnetOk
}

function BitRow({
  label,
  value,
  prefix,
}: {
  label: string
  value: number
  prefix: number
}) {
  const octets = ipv4Octets(value)

  return (
    <div className="grid grid-cols-[72px_1fr] items-center gap-2 sm:grid-cols-[88px_1fr]">
      <span className="text-xs text-mute">{label}</span>
      <div className="flex flex-wrap gap-1">
        {octets.map((octet, octetIndex) => (
          <div key={`${label}-octet-${octetIndex}`} className="flex gap-px">
            {octetToBits(octet)
              .split('')
              .map((bit, indexInOctet) => {
                const currentBit = octetIndex * 8 + indexInOctet
                const isNetwork = currentBit < prefix
                return (
                  <span
                    key={`${label}-bit-${currentBit}`}
                    className={`inline-flex h-6 w-[11px] items-center justify-center text-[10px] sm:w-3.5 sm:text-[11px] ${
                      isNetwork ? 'bg-lilac text-ink' : 'bg-usable text-ink'
                    }`}
                  >
                    {bit}
                  </span>
                )
              })}
          </div>
        ))}
      </div>
    </div>
  )
}

export function BitStrip({ result }: BitStripProps) {
  const maskOctets = ipv4Octets(result.maskInt)

  return (
    <section className="mt-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-sm text-mute">Bit network / host</h2>
        <p className="text-xs text-mute">
          Tím = network · xanh = host
        </p>
      </div>

      <div className="mt-3 space-y-2 overflow-x-auto pb-1">
        <BitRow label="IP" value={result.ipInt} prefix={result.prefix} />
        <BitRow label="Mask" value={result.maskInt} prefix={result.prefix} />
        <BitRow label="Network" value={result.networkInt} prefix={result.prefix} />
      </div>

      <p className="mt-3 text-sm">
        Mask{' '}
        {maskOctets.map((octet, index) => (
          <span key={`mask-octet-${index}`}>
            {index > 0 ? '.' : ''}
            <span
              className={
                index + 1 === result.interestingOctet
                  ? 'bg-usable px-1 font-semibold'
                  : ''
              }
            >
              {octet}
            </span>
          </span>
        ))}
        <span className="text-mute">
          {' '}
          · octet interesting = {result.interestingOctet}
        </span>
      </p>
    </section>
  )
}
