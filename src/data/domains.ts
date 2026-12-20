export type ExamDomain = {
  id: string
  name: string
  weight: number
}

export const EXAM_DOMAINS: ExamDomain[] = [
  { id: 'fundamentals', name: 'Network Fundamentals', weight: 20 },
  { id: 'access', name: 'Network Access', weight: 20 },
  { id: 'connectivity', name: 'IP Connectivity', weight: 25 },
  { id: 'services', name: 'IP Services', weight: 10 },
  { id: 'security', name: 'Security Fundamentals', weight: 15 },
  { id: 'automation', name: 'Automation and Programmability', weight: 10 },
]
