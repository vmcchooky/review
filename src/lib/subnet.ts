export type HostRangeKind = 'standard' | 'rfc3021' | 'host'

export type ParsedCidr = {
  ok: true
  ip: string
  ipInt: number
  prefix: number
}

export type ParseError = {
  ok: false
  error: string
}

export type StepFact = {
  label: string
  value: string
  note: string
}

export type SubnetOk = {
  ok: true
  cidr: string
  ip: string
  ipInt: number
  prefix: number
  mask: string
  maskInt: number
  wildcard: string
  network: string
  networkInt: number
  broadcast: string
  broadcastInt: number
  firstHost: string | null
  lastHost: string | null
  usableHosts: number | null
  hostRangeKind: HostRangeKind
  hostRangeNote: string | null
  blockSize: number
  interestingOctet: 1 | 2 | 3 | 4
  interestingMaskOctet: number
  totalAddresses: number
  ipOffset: number
  steps: StepFact[]
}

export type SubnetResult = SubnetOk | ParseError

export type PracticeAnswers = {
  network: string
  broadcast: string
  firstHost: string
  lastHost: string
  usableHosts: string
}

export type PracticeGrade = {
  network: boolean
  broadcast: boolean
  firstHost: boolean
  lastHost: boolean
  usableHosts: boolean
  allCorrect: boolean
}

export type PracticeTarget = {
  cidr: string
  result: SubnetOk
}

const OCTET_MAX = 255

export function ipv4ToInt(ip: string): number | null {
  const parts = ip.split('.')
  if (parts.length !== 4) return null

  let value = 0
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null
    const octet = Number(part)
    if (octet > OCTET_MAX) return null
    value = value * 256 + octet
  }
  return value
}

export function intToIpv4(value: number): string {
  const n = value >>> 0
  return [
    (n >>> 24) & 255,
    (n >>> 16) & 255,
    (n >>> 8) & 255,
    n & 255,
  ].join('.')
}

export function ipv4Octets(value: number): [number, number, number, number] {
  const n = value >>> 0
  return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]
}

export function octetToBits(octet: number): string {
  return octet.toString(2).padStart(8, '0')
}

export function maskFromPrefix(prefix: number): number {
  if (prefix <= 0) return 0
  if (prefix >= 32) return 0xffffffff
  return (0xffffffff << (32 - prefix)) >>> 0
}

export function parseCidrInput(raw: string): ParsedCidr | ParseError {
  const input = raw.trim()
  if (!input) {
    return { ok: false, error: 'Nhập địa chỉ dạng IP/CIDR, ví dụ 192.168.10.77/26.' }
  }

  const match = /^(\d{1,3}(?:\.\d{1,3}){3})\/(\d{1,2})$/.exec(input)
  if (!match) {
    return {
      ok: false,
      error: 'Sai định dạng. Dùng IPv4/CIDR, ví dụ 192.168.10.77/26.',
    }
  }

  const ip = match[1]
  const prefix = Number(match[2])
  const ipInt = ipv4ToInt(ip)
  if (ipInt === null) {
    return { ok: false, error: 'Mỗi octet phải nằm trong khoảng 0–255.' }
  }
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) {
    return { ok: false, error: 'Prefix phải là số nguyên từ 0 đến 32.' }
  }

  return { ok: true, ip: intToIpv4(ipInt), ipInt, prefix }
}

function interestingOctetInfo(maskInt: number): {
  interestingOctet: 1 | 2 | 3 | 4
  interestingMaskOctet: number
  blockSize: number
} {
  const octets = [
    (maskInt >>> 24) & 255,
    (maskInt >>> 16) & 255,
    (maskInt >>> 8) & 255,
    maskInt & 255,
  ]

  for (let index = 0; index < 4; index += 1) {
    if (octets[index] < 255) {
      return {
        interestingOctet: (index + 1) as 1 | 2 | 3 | 4,
        interestingMaskOctet: octets[index],
        blockSize: 256 - octets[index],
      }
    }
  }

  return {
    interestingOctet: 4,
    interestingMaskOctet: 255,
    blockSize: 1,
  }
}

function hostBits(prefix: number): number {
  return 32 - prefix
}

function buildSteps(result: Omit<SubnetOk, 'steps'>): StepFact[] {
  const bits = hostBits(result.prefix)
  const steps: StepFact[] = [
    {
      label: 'Prefix',
      value: `/${result.prefix}`,
      note: `${result.prefix} bit network · ${bits} bit host`,
    },
    {
      label: 'Subnet mask',
      value: result.mask,
      note: `${result.prefix} bit 1 từ trái sang`,
    },
    {
      label: 'Wildcard',
      value: result.wildcard,
      note: 'Đảo subnet mask · dùng trong ACL / OSPF',
    },
    {
      label: 'Block size',
      value: String(result.blockSize),
      note: `Octet ${result.interestingOctet}: 256 − ${result.interestingMaskOctet}`,
    },
    {
      label: 'Network',
      value: result.network,
      note: 'Bit host = 0 · đầu block',
    },
    {
      label: 'Broadcast',
      value: result.broadcast,
      note: 'Bit host = 1 · cuối block',
    },
  ]

  if (result.hostRangeKind === 'standard') {
    steps.push(
      {
        label: 'Usable',
        value: `${result.firstHost} → ${result.lastHost}`,
        note: 'Network + 1 đến broadcast − 1',
      },
      {
        label: 'Số host',
        value: String(result.usableHosts),
        note: `2^${bits} − 2 · trừ network và broadcast`,
      },
    )
  } else if (result.hostRangeKind === 'rfc3021') {
    steps.push({
      label: 'Host range',
      value: 'Không có dải chuẩn',
      note: '/31 = 2 địa chỉ · RFC 3021 · không trừ 2',
    })
  } else {
    steps.push({
      label: 'Host range',
      value: 'Không có dải chuẩn',
      note: '/32 = 1 host route · không trừ 2',
    })
  }

  steps.push({
    label: 'IP nhập',
    value: result.ip,
    note: `Lệch ${result.ipOffset} so với network`,
  })

  return steps
}

export function calculateSubnet(raw: string): SubnetResult {
  const parsed = parseCidrInput(raw)
  if (!parsed.ok) return parsed

  const maskInt = maskFromPrefix(parsed.prefix)
  const wildcardInt = (~maskInt) >>> 0
  const networkInt = (parsed.ipInt & maskInt) >>> 0
  const broadcastInt = (networkInt | wildcardInt) >>> 0
  const totalAddresses = 2 ** hostBits(parsed.prefix)
  const interesting = interestingOctetInfo(maskInt)

  let hostRangeKind: HostRangeKind = 'standard'
  let firstHost: string | null = intToIpv4(networkInt + 1)
  let lastHost: string | null = intToIpv4(broadcastInt - 1)
  let usableHosts: number | null = totalAddresses - 2
  let hostRangeNote: string | null = null

  if (parsed.prefix === 31) {
    hostRangeKind = 'rfc3021'
    firstHost = null
    lastHost = null
    usableHosts = null
    hostRangeNote =
      'Prefix /31 không có dải host chuẩn. RFC 3021 dùng cả 2 địa chỉ cho point-to-point; không trừ 2.'
  } else if (parsed.prefix === 32) {
    hostRangeKind = 'host'
    firstHost = null
    lastHost = null
    usableHosts = null
    hostRangeNote =
      'Prefix /32 là một host route. Không có dải usable host, không có broadcast riêng.'
  }

  const partial: Omit<SubnetOk, 'steps'> = {
    ok: true,
    cidr: `${parsed.ip}/${parsed.prefix}`,
    ip: parsed.ip,
    ipInt: parsed.ipInt,
    prefix: parsed.prefix,
    mask: intToIpv4(maskInt),
    maskInt,
    wildcard: intToIpv4(wildcardInt),
    network: intToIpv4(networkInt),
    networkInt,
    broadcast: intToIpv4(broadcastInt),
    broadcastInt,
    firstHost,
    lastHost,
    usableHosts,
    hostRangeKind,
    hostRangeNote,
    blockSize: interesting.blockSize,
    interestingOctet: interesting.interestingOctet,
    interestingMaskOctet: interesting.interestingMaskOctet,
    totalAddresses,
    ipOffset: parsed.ipInt - networkInt,
  }

  return { ...partial, steps: buildSteps(partial) }
}

function normalizeIpv4(value: string): string | null {
  const parsed = ipv4ToInt(value.trim())
  return parsed === null ? null : intToIpv4(parsed)
}

function normalizeCount(value: string): number | null {
  const trimmed = value.trim().replace(/[^\d]/g, '')
  if (!trimmed) return null
  const count = Number(trimmed)
  return Number.isInteger(count) ? count : null
}

export function gradePractice(target: SubnetOk, answers: PracticeAnswers): PracticeGrade {
  const network = normalizeIpv4(answers.network) === target.network
  const broadcast = normalizeIpv4(answers.broadcast) === target.broadcast
  const firstHost = normalizeIpv4(answers.firstHost) === target.firstHost
  const lastHost = normalizeIpv4(answers.lastHost) === target.lastHost
  const usableHosts = normalizeCount(answers.usableHosts) === target.usableHosts
  return {
    network,
    broadcast,
    firstHost,
    lastHost,
    usableHosts,
    allCorrect: network && broadcast && firstHost && lastHost && usableHosts,
  }
}

function pickPrefix(rng: () => number): number {
  if (rng() < 0.8) {
    return 24 + Math.floor(rng() * 7)
  }
  return 16 + Math.floor(rng() * 8)
}

function randomOctet(rng: () => number, min: number, max: number): number {
  return min + Math.floor(rng() * (max - min + 1))
}

export function randomPracticeTarget(rng: () => number = Math.random): PracticeTarget {
  const prefix = pickPrefix(rng)
  const family = rng()
  let ipInt: number

  if (family < 0.34) {
    ipInt =
      ((10 << 24) >>> 0) +
      randomOctet(rng, 0, 255) * 65536 +
      randomOctet(rng, 0, 255) * 256 +
      randomOctet(rng, 0, 255)
  } else if (family < 0.67) {
    ipInt =
      ((172 << 24) >>> 0) +
      randomOctet(rng, 16, 31) * 65536 +
      randomOctet(rng, 0, 255) * 256 +
      randomOctet(rng, 0, 255)
  } else {
    ipInt =
      ((192 << 24) >>> 0) +
      (168 << 16) +
      randomOctet(rng, 0, 255) * 256 +
      randomOctet(rng, 0, 255)
  }

  const cidr = `${intToIpv4(ipInt >>> 0)}/${prefix}`
  const result = calculateSubnet(cidr)
  if (!result.ok || result.hostRangeKind !== 'standard') {
    return randomPracticeTarget(rng)
  }
  return { cidr: result.cidr, result }
}

export const EXAMPLE_CIDRS = [
  '192.168.10.77/26',
  '172.16.45.130/27',
  '10.1.2.3/20',
  '192.168.1.0/30',
] as const
