import type { Bi } from '../data/types'

export type Lang = 'zh' | 'en'

export function pick(text: Bi, lang: Lang): string {
  return text[lang]
}

export function joinBi(parts: Bi[], sep: Bi): Bi {
  return {
    zh: parts.map((p) => p.zh).join(sep.zh),
    en: parts.map((p) => p.en).join(sep.en),
  }
}

export function fillBi(text: Bi, vars: Record<string, string | number>): Bi {
  const apply = (value: string) =>
    value.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? ''))
  return { zh: apply(text.zh), en: apply(text.en) }
}
