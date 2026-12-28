import { copy } from '../copy'
import type { Bi } from './types'

// 猫史纪 · 五份有地点的物证（§3）
export type MapKey = 'cyprus' | 'egypt' | 'mediterranean' | 'medieval' | 'eurasia'

export interface HistoryStop {
  id: string
  timeLabel: Bi
  placeLabel: Bi
  title: Bi
  body: Bi
  catNote?: Bi
  map: MapKey
  sources: string[]
}

export const historyIntro: Bi = copy.history.intro

const h = copy.history

export const historyStops: HistoryStop[] = [
  { id: 'cyprus', ...h.cyprus, map: 'cyprus', sources: ['R01'] },
  { id: 'egypt', ...h.egypt, map: 'egypt', sources: ['R02'] },
  { id: 'mediterranean', ...h.mediterranean, map: 'mediterranean', sources: ['R03'] },
  { id: 'medieval', ...h.medieval, map: 'medieval', sources: ['R13'] },
  { id: 'eurasia', ...h.eurasia, map: 'eurasia', sources: ['R04'] },
]
