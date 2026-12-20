import { describe, expect, it } from 'vitest'
import {
  calculateSubnet,
  gradePractice,
  parseCidrInput,
  randomPracticeTarget,
} from './subnet'

describe('calculateSubnet required examples', () => {
  it('192.168.10.77/26', () => {
    const result = calculateSubnet('192.168.10.77/26')
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.mask).toBe('255.255.255.192')
    expect(result.wildcard).toBe('0.0.0.63')
    expect(result.network).toBe('192.168.10.64')
    expect(result.broadcast).toBe('192.168.10.127')
    expect(result.firstHost).toBe('192.168.10.65')
    expect(result.lastHost).toBe('192.168.10.126')
    expect(result.usableHosts).toBe(62)
    expect(result.blockSize).toBe(64)
    expect(result.interestingOctet).toBe(4)
    expect(result.ipOffset).toBe(13)
    expect(result.totalAddresses).toBe(64)
  })

  it('172.16.45.130/27', () => {
    const result = calculateSubnet('172.16.45.130/27')
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.mask).toBe('255.255.255.224')
    expect(result.wildcard).toBe('0.0.0.31')
    expect(result.network).toBe('172.16.45.128')
    expect(result.broadcast).toBe('172.16.45.159')
    expect(result.firstHost).toBe('172.16.45.129')
    expect(result.lastHost).toBe('172.16.45.158')
    expect(result.usableHosts).toBe(30)
    expect(result.blockSize).toBe(32)
    expect(result.interestingOctet).toBe(4)
  })

  it('10.1.2.3/20 uses interesting octet 3', () => {
    const result = calculateSubnet('10.1.2.3/20')
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.mask).toBe('255.255.240.0')
    expect(result.wildcard).toBe('0.0.15.255')
    expect(result.network).toBe('10.1.0.0')
    expect(result.broadcast).toBe('10.1.15.255')
    expect(result.firstHost).toBe('10.1.0.1')
    expect(result.lastHost).toBe('10.1.15.254')
    expect(result.usableHosts).toBe(4094)
    expect(result.blockSize).toBe(16)
    expect(result.interestingOctet).toBe(3)
    expect(result.totalAddresses).toBe(4096)
  })

  it('192.168.1.0/30', () => {
    const result = calculateSubnet('192.168.1.0/30')
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.mask).toBe('255.255.255.252')
    expect(result.wildcard).toBe('0.0.0.3')
    expect(result.network).toBe('192.168.1.0')
    expect(result.broadcast).toBe('192.168.1.3')
    expect(result.firstHost).toBe('192.168.1.1')
    expect(result.lastHost).toBe('192.168.1.2')
    expect(result.usableHosts).toBe(2)
    expect(result.blockSize).toBe(4)
    expect(result.interestingOctet).toBe(4)
  })
})

describe('special prefixes', () => {
  it('/31 does not subtract 2 for usable hosts', () => {
    const result = calculateSubnet('192.168.1.0/31')
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.usableHosts).toBeNull()
    expect(result.firstHost).toBeNull()
    expect(result.lastHost).toBeNull()
    expect(result.hostRangeKind).toBe('rfc3021')
    expect(result.totalAddresses).toBe(2)
    expect(result.blockSize).toBe(2)
  })

  it('/32 is a single host address', () => {
    const result = calculateSubnet('10.0.0.8/32')
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.mask).toBe('255.255.255.255')
    expect(result.wildcard).toBe('0.0.0.0')
    expect(result.network).toBe('10.0.0.8')
    expect(result.broadcast).toBe('10.0.0.8')
    expect(result.usableHosts).toBeNull()
    expect(result.hostRangeKind).toBe('host')
    expect(result.blockSize).toBe(1)
    expect(result.interestingOctet).toBe(4)
  })

  it('/0 covers the whole IPv4 space', () => {
    const result = calculateSubnet('8.8.8.8/0')
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.mask).toBe('0.0.0.0')
    expect(result.wildcard).toBe('255.255.255.255')
    expect(result.network).toBe('0.0.0.0')
    expect(result.broadcast).toBe('255.255.255.255')
    expect(result.usableHosts).toBe(4294967294)
    expect(result.interestingOctet).toBe(1)
    expect(result.blockSize).toBe(256)
  })
})

describe('parseCidrInput', () => {
  it('rejects missing prefix, bad octets, and out-of-range prefix', () => {
    expect(parseCidrInput('192.168.10.77').ok).toBe(false)
    expect(parseCidrInput('192.168.10.256/24').ok).toBe(false)
    expect(parseCidrInput('192.168.10.77/33').ok).toBe(false)
    expect(parseCidrInput('abc').ok).toBe(false)
    expect(parseCidrInput('').ok).toBe(false)
  })

  it('accepts surrounding spaces', () => {
    const parsed = parseCidrInput('  192.168.10.77/26  ')
    expect(parsed.ok).toBe(true)
  })
})

describe('practice helpers', () => {
  it('grades each field independently', () => {
    const target = calculateSubnet('192.168.10.77/26')
    expect(target.ok).toBe(true)
    if (!target.ok) return

    const graded = gradePractice(target, {
      network: '192.168.10.64',
      broadcast: '192.168.10.0',
      firstHost: '192.168.10.65',
      lastHost: '192.168.10.126',
      usableHosts: '62',
    })

    expect(graded.network).toBe(true)
    expect(graded.broadcast).toBe(false)
    expect(graded.firstHost).toBe(true)
    expect(graded.lastHost).toBe(true)
    expect(graded.usableHosts).toBe(true)
    expect(graded.allCorrect).toBe(false)
  })

  it('random targets stay in /16–/30 and prefer /24–/30', () => {
    const prefixes: number[] = []
    for (let i = 0; i < 80; i += 1) {
      const item = randomPracticeTarget()
      const parsed = parseCidrInput(item.cidr)
      expect(parsed.ok).toBe(true)
      if (!parsed.ok) return
      expect(parsed.prefix).toBeGreaterThanOrEqual(16)
      expect(parsed.prefix).toBeLessThanOrEqual(30)
      prefixes.push(parsed.prefix)
      const solved = calculateSubnet(item.cidr)
      expect(solved.ok).toBe(true)
    }
    const preferred = prefixes.filter((prefix) => prefix >= 24).length
    expect(preferred).toBeGreaterThan(prefixes.length / 2)
  })
})
