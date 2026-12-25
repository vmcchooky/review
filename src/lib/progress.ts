const STORAGE_KEY = 'ccna-review-progress'

export type ProgressState = {
  openedQuestionIds: string[]
  /** Câu phỏng vấn đánh dấu "chưa thuộc" để ôn lại ở Dashboard */
  notMasteredQuestionIds: string[]
  practiceCorrect: number
  practiceAttempts: number
}

const EMPTY: ProgressState = {
  openedQuestionIds: [],
  notMasteredQuestionIds: [],
  practiceCorrect: 0,
  practiceAttempts: 0,
}

function canUseStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

export function loadProgress(): ProgressState {
  if (!canUseStorage()) return EMPTY
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY
    const parsed = JSON.parse(raw) as Partial<ProgressState>
    return {
      openedQuestionIds: Array.isArray(parsed.openedQuestionIds)
        ? parsed.openedQuestionIds.filter((id) => typeof id === 'string')
        : [],
      notMasteredQuestionIds: Array.isArray(parsed.notMasteredQuestionIds)
        ? parsed.notMasteredQuestionIds.filter((id) => typeof id === 'string')
        : [],
      practiceCorrect: Number.isFinite(parsed.practiceCorrect)
        ? Number(parsed.practiceCorrect)
        : 0,
      practiceAttempts: Number.isFinite(parsed.practiceAttempts)
        ? Number(parsed.practiceAttempts)
        : 0,
    }
  } catch {
    return EMPTY
  }
}

export function saveProgress(next: ProgressState): void {
  if (!canUseStorage()) return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
}

export function markQuestionOpened(id: string): ProgressState {
  const current = loadProgress()
  if (current.openedQuestionIds.includes(id)) return current
  const next = {
    ...current,
    openedQuestionIds: [...current.openedQuestionIds, id],
  }
  saveProgress(next)
  return next
}

export function toggleNotMastered(id: string): ProgressState {
  const current = loadProgress()
  const exists = current.notMasteredQuestionIds.includes(id)
  const next: ProgressState = {
    ...current,
    notMasteredQuestionIds: exists
      ? current.notMasteredQuestionIds.filter((item) => item !== id)
      : [...current.notMasteredQuestionIds, id],
  }
  saveProgress(next)
  return next
}

export function recordPracticeAttempt(correct: boolean): ProgressState {
  const current = loadProgress()
  const next = {
    ...current,
    practiceAttempts: current.practiceAttempts + 1,
    practiceCorrect: current.practiceCorrect + (correct ? 1 : 0),
  }
  saveProgress(next)
  return next
}
