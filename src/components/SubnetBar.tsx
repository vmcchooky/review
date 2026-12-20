import type { SubnetOk } from '../lib/subnet'

type SubnetBarProps = {
  result: SubnetOk
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export function SubnetBar({ result }: SubnetBarProps) {
  const width = 720
  const height = 148
  const barX = 20
  const barY = 52
  const barW = 680
  const barH = 28
  const total = result.totalAddresses
  const unit = barW / total
  const ipCenter = barX + (result.ipOffset + 0.5) * unit
  const networkW = result.hostRangeKind === 'standard' ? unit : 0
  const broadcastW = result.hostRangeKind === 'standard' ? unit : 0
  const usableX = barX + networkW
  const usableW = Math.max(0, barW - networkW - broadcastW)
  const ipNearStart = ipCenter < barX + 120
  const ipNearEnd = ipCenter > barX + barW - 120
  const ipLabelX = clamp(ipCenter, barX + 48, barX + barW - 48)
  const showIpAddress =
    result.ip !== result.network &&
    result.ip !== result.broadcast &&
    !ipNearStart &&
    !ipNearEnd

  return (
    <figure className="mt-6">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`Dải địa chỉ ${result.network} đến ${result.broadcast}, IP ${result.ip}`}
        className="h-auto w-full"
      >
        <rect x={barX} y={barY} width={barW} height={barH} fill="#e9e8f8" />

        {result.hostRangeKind === 'standard' ? (
          <>
            <rect x={barX} y={barY} width={Math.max(networkW, 2)} height={barH} fill="#f5b69e" />
            <rect x={usableX} y={barY} width={usableW} height={barH} fill="#8db9f0" />
            <rect
              x={barX + barW - Math.max(broadcastW, 2)}
              y={barY}
              width={Math.max(broadcastW, 2)}
              height={barH}
              fill="#b7b2aa"
            />
          </>
        ) : (
          <rect x={barX} y={barY} width={barW} height={barH} fill="#8db9f0" />
        )}

        <line
          x1={ipCenter}
          y1={barY - 12}
          x2={ipCenter}
          y2={barY + barH + 10}
          stroke="#2a2826"
          strokeWidth="1.5"
        />
        <polygon
          points={`${ipCenter - 5},${barY - 12} ${ipCenter + 5},${barY - 12} ${ipCenter},${barY - 4}`}
          fill="#2a2826"
        />

        <text
          x={barX}
          y={22}
          fill="#2a2826"
          fontSize="12"
          fontFamily="Segoe UI, sans-serif"
        >
          {result.hostRangeKind === 'standard' ? 'network' : 'đầu block'}
        </text>
        <text
          x={barX + barW}
          y={22}
          textAnchor="end"
          fill="#2a2826"
          fontSize="12"
          fontFamily="Segoe UI, sans-serif"
        >
          {result.hostRangeKind === 'standard' ? 'broadcast' : 'cuối block'}
        </text>
        <text
          x={ipNearStart ? barX : ipNearEnd ? barX + barW : ipLabelX}
          y={40}
          textAnchor={ipNearStart ? 'start' : ipNearEnd ? 'end' : 'middle'}
          fill="#2a2826"
          fontSize="12"
          fontFamily="Segoe UI, sans-serif"
        >
          {result.ip === result.network
            ? 'IP nhập = network'
            : result.ip === result.broadcast
              ? 'IP nhập = broadcast'
              : 'IP nhập'}
        </text>

        <text
          x={barX}
          y={118}
          fill="#2a2826"
          fontSize="13"
          fontFamily="Palatino Linotype, Palatino, Georgia, serif"
        >
          {result.network}
        </text>
        {showIpAddress ? (
          <text
            x={ipLabelX}
            y={118}
            textAnchor="middle"
            fill="#2a2826"
            fontSize="13"
            fontFamily="Palatino Linotype, Palatino, Georgia, serif"
          >
            {result.ip}
          </text>
        ) : null}
        <text
          x={barX + barW}
          y={118}
          textAnchor="end"
          fill="#2a2826"
          fontSize="13"
          fontFamily="Palatino Linotype, Palatino, Georgia, serif"
        >
          {result.broadcast}
        </text>
      </svg>
      <figcaption className="mt-2 text-sm text-mute">
        {result.hostRangeKind === 'standard'
          ? 'Đào = network · xanh = usable · xám = broadcast. Vạch đen là IP bạn nhập, đúng vị trí trong block.'
          : result.hostRangeNote}
      </figcaption>
    </figure>
  )
}
