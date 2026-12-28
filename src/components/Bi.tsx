import type { Bi as BiText } from '../data/types'
import { useLocale } from '../i18n/locale'
import { RichText } from './RichText'

export function Bi({
  text,
  rich = false,
  className = '',
}: {
  text: BiText
  rich?: boolean
  className?: string
  /** 保留旧参数，单语显示时不再改变排版 */
  tone?: 'prose' | 'display' | 'compact'
  align?: 'start' | 'center'
  row?: boolean
}) {
  const { lang } = useLocale()
  const value = text[lang]
  return (
    <span
      className={className || undefined}
      lang={lang === 'zh' ? 'zh-Hans' : 'en'}
      style={value.includes('\n') ? { whiteSpace: 'pre-line' } : undefined}
    >
      {rich ? <RichText text={value} /> : value}
    </span>
  )
}
