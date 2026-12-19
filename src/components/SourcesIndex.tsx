import { copy } from '../copy'
import { sources } from '../data/sources'
import type { Bi, Source } from '../data/types'
import { useLocale } from '../i18n/locale'
import { ui } from '../i18n/ui'
import { Bi as BiText } from './Bi'
import './SourcesIndex.css'

const back: Record<string, { href: string; label: Bi }> = {
  R01: { href: '#top', label: ui.backHome },
  R02: { href: '#top', label: ui.backHome },
  R03: { href: '#history', label: ui.backHistory },
  R04: { href: '#history', label: ui.backHistory },
  R05: { href: '#history', label: ui.backHistory },
  R06: { href: '#history', label: ui.backHistory },
  R07: { href: '#archive', label: ui.backArchive },
  R08: { href: '#archive', label: ui.backArchive },
  R09: { href: '#archive', label: ui.backArchive },
  R10: { href: '#archive', label: ui.backArchive },
  R11: { href: '#archive', label: ui.backArchive },
  R12: { href: '#archive', label: ui.backArchive },
  R13: { href: '#archive', label: ui.backArchive },
  R14: { href: '#archive', label: ui.backArchive },
  R15: { href: '#archive', label: ui.backArchive },
  R16: { href: '#archive', label: ui.backArchive },
  R17: { href: '#experiment', label: ui.backExperiment },
}

function metaLine(s: Source): Bi | null {
  if (!s.author && !s.year) return null
  return {
    zh: [s.author?.zh, s.year].filter(Boolean).join(' · '),
    en: [s.author?.en, s.year].filter(Boolean).join(' · '),
  }
}

export function SourcesIndex() {
  const { t } = useLocale()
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
        <ol className="sources__list">
          {sources.map((s) => (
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
                <BiText text={s.use} />
              </p>
              <a className="sources__back" href={back[s.id]?.href ?? '#top'}>
                <BiText text={back[s.id]?.label ?? ui.backTop} tone="compact" />
              </a>
            </li>
          ))}
        </ol>
        <p className="sources__credit">
          <BiText text={ui.credit} />
        </p>
        <a className="sources__top" href="#top">
          <BiText text={ui.backTop} tone="compact" />
        </a>
      </div>
    </section>
  )
}
