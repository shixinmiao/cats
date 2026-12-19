import { copy } from '../copy'
import type { Bi } from './types'

// 猫史纪 · 五份有地点的物证（§3）
export type MapKey = 'cyprus' | 'egypt' | 'mediterranean' | 'eurasia' | 'street'

export interface HistoryStop {
  id: string
  timeLabel: Bi
  placeLabel: Bi
  title: Bi
  body: Bi
  catNote: Bi
  map: MapKey
  sources: string[]
}

export const historyIntro: Bi = copy.history.intro

const h = copy.history

export const historyStops: HistoryStop[] = [
  { id: 'cyprus', ...h.cyprus, map: 'cyprus', sources: ['R03'] },
  { id: 'egypt', ...h.egypt, map: 'egypt', sources: ['R04'] },
  { id: 'mediterranean', ...h.mediterranean, map: 'mediterranean', sources: ['R05'] },
  { id: 'eurasia', ...h.eurasia, map: 'eurasia', sources: ['R06'] },
  { id: 'street', ...h.street, map: 'street', sources: ['R13', 'R14'] },
]
