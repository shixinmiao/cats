import { copy } from '../copy'
import { sources } from '../data/sources'
import type { Bi, Source } from '../data/types'
import { useLocale } from '../i18n/locale'
import { ui } from '../i18n/ui'
import { Bi as BiText } from './Bi'
import './SourcesIndex.css'

const back: Record<string, { href: string; label: Bi }> = {
  R01: { href: '#history', label: ui.backHistory },
  R02: { href: '#history', label: ui.backHistory },
  R03: { href: '#history', label: ui.backHistory },
  R04: { href: '#history', label: ui.backHistory },
  R05: { href: '#archive', label: ui.backArchive },
  R06: { href: '#archive', label: ui.backArchive },
  R07: { href: '#archive', label: ui.backArchive },
  R08: { href: '#archive', label: ui.backArchive },
  R09: { href: '#archive', label: ui.backArchive },
  R10: { href: '#archive', label: ui.backArchive },
  R11: { href: '#archive', label: ui.backArchive },
  R12: { href: '#archive', label: ui.backArchive },
  R13: { href: '#archive', label: ui.backArchive },
  R14: { href: '#archive', label: ui.backArchive },
}

function metaLine(s: Source): Bi | null {
  if (!s.author && !s.year) return null
  return {
    zh: [s.author?.zh, s.year].filter(Boolean).join(' · '),
    en: [s.author?.en, s.year].filter(Boolean).join(' · '),
  }
}

function SourceList({ items }: { items: Source[] }) {
  return (
    <ol className="sources__list">
      {items.map((s) => (
        <li key={s.id} id={`source-${s.id}`}>
          <p className="sources__id">{s.id}</p>
          <p className="sources__name">
            <a href={s.url} target="_blank" rel="noreferrer">
              <BiText text={s.title} />
            </a>
            {metaLine(s) && (
              <span>
                {' '}
                · <BiText text={metaLine(s)!} row />
              </span>
            )}
          </p>
          <p className="sources__use">
            <a href={s.url} target="_blank" rel="noreferrer">
              <BiText text={ui.readSource} tone="compact" />
            </a>
          </p>
          <a className="sources__back" href={back[s.id]?.href ?? '#top'}>
            <BiText text={back[s.id]?.label ?? ui.backTop} tone="compact" />
          </a>
        </li>
      ))}
    </ol>
  )
}

export function SourcesIndex() {
  const { t } = useLocale()
  const research = sources
  return (
    <section id="sources" className="sources" aria-label={t(ui.sourcesLabel)}>
      <div className="container">
        <p className="sources__kicker en">{copy.kickers.sources}</p>
        <h2 className="sources__title">
          <BiText text={ui.sourcesTitle} tone="display" />
        </h2>
        <p className="sources__lead">
          <BiText text={ui.sourcesLead} />
        </p>
        <h3 className="sources__group">
          <BiText text={ui.researchGroup} tone="compact" />
        </h3>
        <SourceList items={research} />
      </div>
    </section>
  )
}
