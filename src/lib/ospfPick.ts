import { ipv4ToInt } from './subnet'

export type OspfRouter = {
  name: string
  priority: number
  routerId: string
}

export function pickDr(routers: OspfRouter[]): OspfRouter | null {
  const eligible = routers.filter((router) => router.priority > 0)
  if (eligible.length === 0) return null

  return [...eligible].sort((left, right) => {
    if (left.priority !== right.priority) return right.priority - left.priority
    const leftId = ipv4ToInt(left.routerId) ?? 0
    const rightId = ipv4ToInt(right.routerId) ?? 0
    return rightId - leftId
  })[0] ?? null
}
