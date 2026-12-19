import { Fragment } from 'react'
import { copy } from '../copy'
import { useLocale } from '../i18n/locale'
import { ui } from '../i18n/ui'

// 将正文中的 〔R03〕 / 〔R07、R10、R11〕 渲染为指向页尾来源索引的可点击入口。
const REF_RE = /〔([^〕]+)〕/g

export function RichText({ text }: { text: string }) {
  const { lang, t } = useLocale()
  const nodes: React.ReactNode[] = []
  let last = 0
  let m: RegExpExecArray | null
  REF_RE.lastIndex = 0
  let key = 0
  while ((m = REF_RE.exec(text)) !== null) {
    if (m.index > last) nodes.push(<Fragment key={key++}>{text.slice(last, m.index)}</Fragment>)
    const ids = m[1].split(/[、,，]/).map((s) => s.trim()).filter(Boolean)
    nodes.push(
      <span className="src-group" key={key++}>
        〔
        {ids.map((id, i) => (
          <Fragment key={id}>
            {i > 0 && copy.listSep[lang]}
            <a
              className="src-ref"
              href={`#source-${id}`}
              aria-label={`${t(ui.sourceRef)} ${id}`}
            >
              {id}
            </a>
          </Fragment>
        ))}
        〕
      </span>,
    )
    last = m.index + m[0].length
  }
  if (last < text.length) nodes.push(<Fragment key={key++}>{text.slice(last)}</Fragment>)
  return <>{nodes}</>
}
