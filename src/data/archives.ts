import { copy } from '../copy'
import type { LabCatId } from './labCats'
import type { Bi } from './types'

// 科学解码 · 六份档案（§4）。交互类型固定为 purr / skull / blink / flip / folklore / network。

export type ArchiveKind = 'purr' | 'skull' | 'blink' | 'flip' | 'folklore' | 'network'
export type ArchiveGroupId = 'bio' | 'psy' | 'culture' | 'city'

export interface ArchiveFile {
  id: string
  group: ArchiveGroupId
  title: Bi
  kind: ArchiveKind
  /** 观察记录，可含 〔Rxx〕 */
  observation: Bi
  catNote?: Bi
  sources: string[]
}

export interface ArchiveGroup {
  id: ArchiveGroupId
  label: Bi
  fileIds: string[]
  cat: LabCatId
}

const a = copy.archive

export const archiveIntro: Bi = a.intro

export const archiveGroups: ArchiveGroup[] = [
  { id: 'bio', label: a.groups.bio, fileIds: ['purr', 'skull'], cat: 'calico' },
  { id: 'psy', label: a.groups.psy, fileIds: ['blink', 'flip'], cat: 'fluff' },
  { id: 'city', label: a.groups.city, fileIds: ['network'], cat: 'snow' },
  { id: 'culture', label: a.groups.culture, fileIds: ['folklore'], cat: 'slate' },
]

export const archiveGroupMap: Record<ArchiveGroupId, ArchiveGroup> = Object.fromEntries(
  archiveGroups.map((group) => [group.id, group]),
) as Record<ArchiveGroupId, ArchiveGroup>

export const archives: ArchiveFile[] = [
  { id: 'purr', group: 'bio', kind: 'purr', sources: ['R05', 'R06'], ...a.files.purr },
  { id: 'skull', group: 'bio', kind: 'skull', sources: ['R07'], ...a.files.skull },
  { id: 'blink', group: 'psy', kind: 'blink', sources: ['R08'], ...a.files.blink },
  { id: 'flip', group: 'psy', kind: 'flip', sources: ['R10'], ...a.files.flip },
  { id: 'folklore', group: 'culture', kind: 'folklore', sources: ['R13', 'R14'], ...a.files.folklore },
  { id: 'network', group: 'city', kind: 'network', sources: ['R11', 'R12'], ...a.files.network },
]

export const archiveMap: Record<string, ArchiveFile> = Object.fromEntries(
  archives.map((item) => [item.id, item]),
)

export const skullRows: { angle: Bi; wild: Bi; home: Bi }[] = a.skullRows

export const flipCards: { id: string; human: Bi; confession: Bi; hint: Bi }[] = [
  { id: 'ignore', ...a.flip.ignore },
  { id: 'food', ...a.flip.food },
  { id: 'obey', ...a.flip.obey },
]

export const folklorePages: { id: string; place: Bi; body: Bi; photo: string; record: Bi }[] = [
  { id: 'europe', ...a.folklore.europe },
  { id: 'cambridge', ...a.folklore.cambridge },
]

export interface CityNode {
  id: string
  label: Bi
  rel: Bi
  text: Bi
  x: number
  y: number
}

export const cityNodes: CityNode[] = [
  { id: 'owner', ...a.city.owner, x: 260, y: 42 },
  { id: 'vet', ...a.city.vet, x: 438, y: 96 },
  { id: 'brand', ...a.city.brand, x: 470, y: 214 },
  { id: 'community', ...a.city.community, x: 430, y: 332 },
  { id: 'rescue', ...a.city.rescue, x: 260, y: 386 },
  { id: 'social', ...a.city.social, x: 90, y: 332 },
  { id: 'cafe', ...a.city.cafe, x: 48, y: 214 },
  { id: 'city', ...a.city.city, x: 82, y: 96 },
]

export const bowlSteps: { id: string; label: Bi }[] = [
  { id: 'dinner', label: a.bowl.dinner },
  { id: 'hall', label: a.bowl.hall },
  { id: 'deal', label: a.bowl.deal },
]
