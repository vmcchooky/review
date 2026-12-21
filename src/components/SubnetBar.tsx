import type { SubnetOk } from '../lib/subnet'

type SubnetBarProps = {
  result: SubnetOk
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export function SubnetBar({ result }: SubnetBarProps) {
  const width = 720
  const height = 150
  const barX = 20
  const barY = 62
  const barW = 680
  const barH = 36
  const total = result.totalAddresses
  const unit = barW / total
  const ipCenter = barX + (result.ipOffset + 0.5) * unit
  const networkW = result.hostRangeKind === 'standard' ? Math.max(unit, 3) : 0
  const broadcastW = result.hostRangeKind === 'standard' ? Math.max(unit, 3) : 0
  const usableX = barX + networkW
  const usableW = Math.max(0, barW - networkW - broadcastW)
  const ipLabelX = clamp(ipCenter, barX + 70, barX + barW - 70)

  return (
    <figure className="mt-6">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`Dải địa chỉ ${result.network} đến ${result.broadcast}, IP ${result.ip}`}
        className="h-auto w-full"
      >
        <text x={barX} y={20} fill="var(--color-ink)" fontSize="12" fontFamily="Segoe UI, sans-serif">
          {result.hostRangeKind === 'standard' ? 'network' : 'đầu block'}
        </text>
        <text
          x={barX + barW / 2}
          y={20}
          textAnchor="middle"
          fill="var(--color-ink)"
          fontSize="12"
          fontFamily="Segoe UI, sans-serif"
        >
          {result.hostRangeKind === 'standard' ? 'usable' : 'host'}
        </text>
        <text
          x={barX + barW}
          y={20}
          textAnchor="end"
          fill="var(--color-ink)"
          fontSize="12"
          fontFamily="Segoe UI, sans-serif"
        >
          {result.hostRangeKind === 'standard' ? 'broadcast' : 'cuối block'}
        </text>
        <text
          x={ipLabelX}
          y={42}
          textAnchor="middle"
          fill="var(--color-ink)"
          fontSize="12"
          fontFamily="Segoe UI, sans-serif"
        >
          IP nhập {result.ip}
        </text>

        <rect x={barX} y={barY} width={barW} height={barH} fill="var(--color-lilac)" />

        {result.hostRangeKind === 'standard' ? (
          <>
            <rect x={barX} y={barY} width={networkW} height={barH} fill="var(--color-network)" />
            <rect x={usableX} y={barY} width={usableW} height={barH} fill="var(--color-usable)" />
            <rect
              x={barX + barW - broadcastW}
              y={barY}
              width={broadcastW}
              height={barH}
              fill="var(--color-broadcast)"
            />
          </>
        ) : (
          <rect x={barX} y={barY} width={barW} height={barH} fill="var(--color-usable)" />
        )}

        <line
          x1={ipCenter}
          y1={barY - 8}
          x2={ipCenter}
          y2={barY + barH + 8}
          stroke="var(--color-ink)"
          strokeWidth="1.5"
        />
        <polygon
          points={`${ipCenter - 5},${barY - 8} ${ipCenter + 5},${barY - 8} ${ipCenter},${barY - 1}`}
          fill="var(--color-ink)"
        />

        <text
          x={barX}
          y={128}
          fill="var(--color-ink)"
          fontSize="13"
          fontFamily="Palatino Linotype, Palatino, Georgia, serif"
        >
          {result.network}
        </text>
        <text
          x={barX + barW}
          y={128}
          textAnchor="end"
          fill="var(--color-ink)"
          fontSize="13"
          fontFamily="Palatino Linotype, Palatino, Georgia, serif"
        >
          {result.broadcast}
        </text>
      </svg>
      <figcaption className="mt-2 flex flex-wrap gap-3 text-sm">
        <span>
          <span className="mr-1 inline-block h-3 w-3 bg-network align-middle" />
          network
        </span>
        <span>
          <span className="mr-1 inline-block h-3 w-3 bg-usable align-middle" />
          usable
        </span>
        <span>
          <span className="mr-1 inline-block h-3 w-3 bg-broadcast align-middle" />
          broadcast
        </span>
      </figcaption>
    </figure>
  )
}
