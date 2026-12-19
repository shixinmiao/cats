import { copy } from '../copy'
import type { EntryCard, Manifesto } from './types'

// 上屏句子在 src/copy.ts。这里只保留不上屏的插画备注。

export const hero = copy.hero

export const manifestos: Manifesto[] = copy.manifestos

export const entryCards: EntryCard[] = [
  {
    id: 'history',
    anchor: '#history',
    ...copy.cards.history,
    illustration: '绕过海岸线的尾巴',
  },
  {
    id: 'archive',
    anchor: '#archive',
    ...copy.cards.archive,
    illustration: '放大镜里的杏仁眼',
  },
  {
    id: 'experiment',
    anchor: '#experiment',
    ...copy.cards.experiment,
    illustration: '一张被爪子按住的记录纸',
  },
]
