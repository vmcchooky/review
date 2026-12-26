import { calculateSubnet } from '../lib/subnet'

export type VlsmRow = {
  subnet: string
  need: string
  cidr: string
  network: string
  usable: string
  broadcast: string
}

const SPECS: { subnet: string; need: string; networkStart: number; prefix: number }[] = [
  { subnet: 'Kinh doanh', need: '60 host', networkStart: 0, prefix: 26 },
  { subnet: 'Kế toán', need: '45 host', networkStart: 64, prefix: 26 },
  { subnet: 'Kỹ thuật / Dev', need: '25 host', networkStart: 128, prefix: 27 },
  { subnet: 'Phòng họp (Wi-Fi)', need: '12 host', networkStart: 160, prefix: 28 },
  { subnet: 'Quản trị / Server', need: '5 host', networkStart: 176, prefix: 29 },
]

export const VLSM_EXAMPLE =
  'Có mạng 192.168.1.0/24, cần chia cho 5 nhóm theo thứ tự nhu cầu giảm dần: Kinh doanh 60 host, Kế toán 45 host, Kỹ thuật/Dev 25 host, Phòng họp (Wi-Fi) 12 host, Quản trị/Server 5 host. Sắp lớn trước nhỏ sau rồi cấp prefix vừa đủ cho từng nhóm, cộng dồn block size để có network kế tiếp.'

export const VLSM_ROWS: VlsmRow[] = SPECS.map((spec) => {
  const result = calculateSubnet(`192.168.1.${spec.networkStart}/${spec.prefix}`)
  if (!result.ok) {
    throw new Error(`Không tính được VLSM cho ${spec.subnet}`)
  }
  return {
    subnet: spec.subnet,
    need: spec.need,
    cidr: `${result.network}/${result.prefix}`,
    network: result.network,
    usable:
      result.firstHost && result.lastHost ? `${result.firstHost} – ${result.lastHost}` : '—',
    broadcast: result.broadcast,
  }
})
