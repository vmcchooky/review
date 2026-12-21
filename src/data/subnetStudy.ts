import { calculateSubnet } from '../lib/subnet'

export type PrefixRow = {
  prefix: number
  mask: string
  block: number
  hosts: string
  octet: number
}

export type StudyTip = {
  title: string
  fact: string
}

const PREFIXES = [16, 20, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32]

export const PREFIX_ROWS: PrefixRow[] = PREFIXES.map((prefix) => {
  const result = calculateSubnet(`10.0.0.0/${prefix}`)
  if (!result.ok) {
    throw new Error(`Không tính được /${prefix}`)
  }
  return {
    prefix,
    mask: result.mask,
    block: result.blockSize,
    octet: result.interestingOctet,
    hosts:
      result.usableHosts === null
        ? prefix === 31
          ? '2 địa chỉ'
          : '1 host'
        : String(result.usableHosts),
  }
})

export const METHOD_STEPS: StudyTip[] = [
  { title: '1 · Prefix', fact: 'Đổi **/n** thành mask. Ví dụ **/26** = **255.255.255.192**.' },
  { title: '2 · Octet interesting', fact: 'Octet đầu tiên mask không còn **255**. **/26** ở octet 4. **/20** ở octet 3.' },
  { title: '3 · Block size', fact: '**256 − mask octet**. /26: 256 − 192 = **64**. /20: 256 − 240 = **16**.' },
  { title: '4 · Block chứa IP', fact: 'Các mốc là bội số của block. **77** nằm trong **64–127**.' },
  { title: '5 · Network / broadcast', fact: 'Đầu block = network. Cuối block = broadcast.' },
  { title: '6 · Usable', fact: 'Network + 1 đến broadcast − 1. Số host = **2^h − 2**, trừ **/31 /32**.' },
]

export const LEARN_TIPS: StudyTip[] = [
  { title: 'Thuộc /24–/30 trước', fact: 'Đây là dải thi và phỏng vấn hỏi nhiều nhất.' },
  { title: 'Đừng lấy block ở octet 4 khi mask octet 4 = 0', fact: '**/20** mask **255.255.240.0**. Block nằm ở octet 3.' },
  { title: 'Wildcard = đảo mask', fact: '**255.255.255.192** → **0.0.0.63**. ACL và OSPF dùng wildcard.' },
  { title: 'Network luôn chia hết cho block', fact: 'Octet interesting của network là **0, 64, 128…** với block 64.' },
  { title: '/31 và /32 không trừ 2', fact: '**/31** có 2 địa chỉ. **/32** là host route.' },
]

export const FIELD_TIPS: StudyTip[] = [
  { title: 'Ping gateway fail', fact: 'Kiểm tra **IP + mask** trước. Sai mask thì host tưởng khác subnet.' },
  { title: 'Cùng switch, khác subnet', fact: 'Không nói chuyện trực tiếp. Cần **default gateway**.' },
  { title: 'IP = network hoặc broadcast', fact: 'Với **/0–/30**, không gán hai địa chỉ này cho host.' },
  { title: 'Host và gateway phải cùng subnet', fact: 'AND mask của host IP và GW IP phải ra cùng network.' },
  { title: 'P2P', fact: 'WAN cũ hay dùng **/30**. Ngày nay **/31** cũng gặp, RFC 3021.' },
  { title: 'Khi phỏng vấn', fact: 'Nói to: prefix → mask → octet interesting → block → network → broadcast → usable.' },
  { title: 'VLSM', fact: 'Chia nhu cầu host **lớn trước**, rồi mới tới subnet nhỏ.' },
]

export const BLOCKS_26 = [0, 64, 128, 192]
