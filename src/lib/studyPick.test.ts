import { describe, expect, it } from 'vitest'
import { pickDr } from './ospfPick'
import { pickRoute } from './routePick'
import { pickRootBridge } from './stp'

describe('pickRootBridge', () => {
  it('picks the lowest priority, then the lowest MAC', () => {
    const root = pickRootBridge([
      { name: 'SW1', priority: 32768, mac: '0000.0000.0001' },
      { name: 'SW2', priority: 24576, mac: '0000.0000.0002' },
      { name: 'SW3', priority: 32768, mac: '0000.0000.0000' },
    ])
    expect(root?.name).toBe('SW2')
  })

  it('uses MAC when priorities tie', () => {
    const root = pickRootBridge([
      { name: 'SW1', priority: 32768, mac: '0000.0000.0003' },
      { name: 'SW2', priority: 32768, mac: '0000.0000.0001' },
    ])
    expect(root?.name).toBe('SW2')
  })
})

describe('pickRoute', () => {
  it('prefers longest prefix, then AD, then metric', () => {
    const winner = pickRoute('10.1.1.8', [
      { prefix: '0.0.0.0', prefixLength: 0, ad: 1, metric: 0, label: 'default' },
      { prefix: '10.1.0.0', prefixLength: 16, ad: 1, metric: 0, label: 'static /16' },
      { prefix: '10.1.1.0', prefixLength: 24, ad: 110, metric: 20, label: 'OSPF /24' },
      { prefix: '10.1.1.0', prefixLength: 24, ad: 110, metric: 10, label: 'OSPF /24 better' },
    ])
    expect(winner?.label).toBe('OSPF /24 better')
  })
})

describe('pickDr', () => {
  it('picks highest priority, then highest router ID, and skips priority 0', () => {
    const dr = pickDr([
      { name: 'R1', priority: 1, routerId: '1.1.1.1' },
      { name: 'R2', priority: 100, routerId: '2.2.2.2' },
      { name: 'R3', priority: 0, routerId: '9.9.9.9' },
    ])
    expect(dr?.name).toBe('R2')
  })
})
