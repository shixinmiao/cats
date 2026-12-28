import { copy } from '../copy'
import type { Bi } from './types'

// 互动实验 · 五幕笔录与五级结果（§5）。括号内分数只存在于 score 字段。

export interface QuizOption {
  id: string
  action: Bi
  score: 0 | 1 | 2
  /** 场景里变化的那一个细节 */
  visual?: Bi
  /** 一行回执 */
  receipt: Bi
}

export interface QuizQuestion {
  id: string
  time: string
  scene: Bi
  dimension?: Bi
  options: QuizOption[]
}

export interface Level {
  id: string
  min: number
  max: number
  name: Bi
  body: Bi
  /** 结果卡插图变体 */
  variant: 'ears' | 'paw' | 'chair' | 'spoon' | 'stamp'
}

const q = copy.quiz

export const quizIntro: Bi = q.intro

export const questions: QuizQuestion[] = [
  {
    id: 'q1',
    time: q.q1.time,
    scene: q.q1.scene,
    options: [
      { id: 'q1a', score: 1, ...q.q1.q1a },
      { id: 'q1b', score: 0, ...q.q1.q1b },
      { id: 'q1c', score: 2, ...q.q1.q1c },
    ],
  },
  {
    id: 'q2',
    time: q.q2.time,
    scene: q.q2.scene,
    options: [
      { id: 'q2a', score: 0, ...q.q2.q2a },
      { id: 'q2b', score: 1, ...q.q2.q2b },
      { id: 'q2c', score: 2, ...q.q2.q2c },
    ],
  },
  {
    id: 'q3',
    time: q.q3.time,
    scene: q.q3.scene,
    options: [
      { id: 'q3a', score: 2, ...q.q3.q3a },
      { id: 'q3b', score: 0, ...q.q3.q3b },
      { id: 'q3c', score: 1, ...q.q3.q3c },
    ],
  },
  {
    id: 'q4',
    time: q.q4.time,
    scene: q.q4.scene,
    options: [
      { id: 'q4a', score: 1, ...q.q4.q4a },
      { id: 'q4b', score: 2, ...q.q4.q4b },
      { id: 'q4c', score: 0, ...q.q4.q4c },
    ],
  },
  {
    id: 'q5',
    time: q.q5.time,
    scene: q.q5.scene,
    options: [
      { id: 'q5a', score: 1, ...q.q5.q5a },
      { id: 'q5b', score: 2, ...q.q5.q5b },
      { id: 'q5c', score: 0, ...q.q5.q5c },
    ],
  },
]

export const levels: Level[] = [
  { id: 'l1', min: 0, max: 1, variant: 'ears', ...q.levels.l1 },
  { id: 'l2', min: 2, max: 3, variant: 'paw', ...q.levels.l2 },
  { id: 'l3', min: 4, max: 6, variant: 'chair', ...q.levels.l3 },
  { id: 'l4', min: 7, max: 8, variant: 'spoon', ...q.levels.l4 },
  { id: 'l5', min: 9, max: 10, variant: 'stamp', ...q.levels.l5 },
]

export const levelCards: Record<Level['id'], { front: string; back: string }> = {
  l1: { front: './cards/01.jpg', back: './cards/02.jpg' },
  l2: { front: './cards/03.jpg', back: './cards/04.jpg' },
  l3: { front: './cards/05.jpg', back: './cards/06.jpg' },
  l4: { front: './cards/07.jpg', back: './cards/08.jpg' },
  l5: { front: './cards/09.jpg', back: './cards/10.jpg' },
}

export interface QuizResult {
  total: number
  index: number
  level: Level
  evidence: Bi
  questionId: string
  optionId: string
}

export function optionById(q: QuizQuestion, optionId: string): QuizOption | undefined {
  return q.options.find((o) => o.id === optionId)
}

/** 五题齐全才结算。证据取个人得分最高的一幕，平分时取题号最早的一幕。 */
export function settle(answers: Record<string, string>): QuizResult | null {
  const picked: { q: QuizQuestion; opt: QuizOption }[] = []
  for (const question of questions) {
    const opt = optionById(question, answers[question.id] ?? '')
    if (!opt) return null
    picked.push({ q: question, opt })
  }
  const total = picked.reduce((s, p) => s + p.opt.score, 0)
  const level = levels.find((l) => total >= l.min && total <= l.max)
  if (!level) return null
  let best = picked[0]
  for (const p of picked) {
    if (p.opt.score > best.opt.score) best = p
  }
  return {
    total,
    index: 10 * total,
    level,
    evidence: {
      zh: `${best.opt.action.zh}${best.opt.receipt.zh}`,
      en: `${best.opt.action.en} ${best.opt.receipt.en}`,
    },
    questionId: best.q.id,
    optionId: best.opt.id,
  }
}
