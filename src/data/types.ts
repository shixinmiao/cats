// ============================================================
// 共享数据类型。上屏文案一律中英成对。
// ============================================================

export interface Bi {
  zh: string
  en: string
}

export interface Source {
  id: string // 如 "R01"
  title: Bi
  author?: Bi // 作者或机构
  year?: string
  url: string
  use: Bi // 用途
}

export interface Manifesto {
  claim: Bi // 猫方宣言（上屏）
  note: Bi // 观察员记录（上屏），可含 〔Rxx〕
  media?: Bi // 画面／声音 描述
}

export interface EntryCard {
  id: string
  anchor: string // 锚点，如 "#history"
  name: Bi
  line: Bi
  illustration: string // 插画描述，不上屏
}
