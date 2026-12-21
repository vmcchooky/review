import { ipv4ToInt } from './subnet'

export type RouteCandidate = {
  prefix: string
  prefixLength: number
  ad: number
  metric: number
  label: string
}

function maskFromPrefix(prefixLength: number): number {
  if (prefixLength <= 0) return 0
  if (prefixLength >= 32) return 0xffffffff
  return (0xffffffff << (32 - prefixLength)) >>> 0
}

export function routeMatches(destination: string, route: RouteCandidate): boolean {
  const dest = ipv4ToInt(destination)
  const network = ipv4ToInt(route.prefix)
  if (dest === null || network === null) return false
  const mask = maskFromPrefix(route.prefixLength)
  return (dest & mask) === (network & mask)
}

export function pickRoute(
  destination: string,
  routes: RouteCandidate[],
): RouteCandidate | null {
  const matches = routes.filter((route) => routeMatches(destination, route))
  if (matches.length === 0) return null

  return [...matches].sort((left, right) => {
    if (left.prefixLength !== right.prefixLength) {
      return right.prefixLength - left.prefixLength
    }
    if (left.ad !== right.ad) return left.ad - right.ad
    return left.metric - right.metric
  })[0] ?? null
}
