import { questions, optionById, type QuizQuestion } from '../data/quiz'

const KEY = 'cats-quiz-v1'

export type QuizPhase = 'intro' | 'scene' | 'result'

export interface QuizSave {
  v: 1
  phase: QuizPhase
  index: number
  answers: Record<string, string>
}

const empty = (): QuizSave => ({ v: 1, phase: 'intro', index: 0, answers: {} })

function validOption(q: QuizQuestion, optionId: string): boolean {
  return !!optionById(q, optionId)
}

function sanitize(raw: unknown): QuizSave {
  const base = empty()
  if (!raw || typeof raw !== 'object') return base
  const o = raw as Partial<QuizSave>
  if (o.v !== 1) return base
  const answers: Record<string, string> = {}
  if (o.answers && typeof o.answers === 'object') {
    for (const q of questions) {
      const id = (o.answers as Record<string, string>)[q.id]
      if (typeof id === 'string' && validOption(q, id)) answers[q.id] = id
    }
  }
  let index = typeof o.index === 'number' && Number.isFinite(o.index) ? Math.floor(o.index) : 0
  if (index < 0) index = 0
  if (index > questions.length - 1) index = questions.length - 1
  const complete = questions.every((q) => answers[q.id])
  let phase: QuizPhase = o.phase === 'scene' || o.phase === 'result' || o.phase === 'intro' ? o.phase : 'intro'
  if (phase === 'result' && !complete) {
    phase = 'scene'
    const missing = questions.findIndex((q) => !answers[q.id])
    index = missing === -1 ? 0 : missing
  }
  if (phase === 'scene' && !questions[index]) {
    phase = 'intro'
    index = 0
  }
  return { v: 1, phase, index, answers }
}

export function loadQuiz(): QuizSave {
  try {
    const text = sessionStorage.getItem(KEY)
    if (!text) return empty()
    return sanitize(JSON.parse(text))
  } catch {
    return empty()
  }
}

export function saveQuiz(state: QuizSave): void {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* 存储不可用时只留在内存 */
  }
}

export function clearQuiz(): void {
  try {
    sessionStorage.removeItem(KEY)
  } catch {
    /* 忽略 */
  }
}
