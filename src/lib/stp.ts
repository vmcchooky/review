export type StpSwitch = {
  name: string
  priority: number
  mac: string
}

function macKey(mac: string): string {
  return mac.replace(/[^0-9a-fA-F]/g, '').toLowerCase().padStart(12, '0')
}

export function compareBridgeId(left: StpSwitch, right: StpSwitch): number {
  if (left.priority !== right.priority) return left.priority - right.priority
  return macKey(left.mac).localeCompare(macKey(right.mac))
}

export function pickRootBridge(switches: StpSwitch[]): StpSwitch | null {
  if (switches.length === 0) return null
  return [...switches].sort(compareBridgeId)[0] ?? null
}
