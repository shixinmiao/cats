import { useState } from 'react'
import { copy } from '../copy'
import { historyIntro, historyStops } from '../data/history'
import { useLocale } from '../i18n/locale'
import { ui } from '../i18n/ui'
import { DeskMap } from './DeskMap'
import { Bi } from './Bi'
import './HistoryAtlas.css'

export function HistoryAtlas() {
  const { t } = useLocale()
  const [active, setActive] = useState(historyStops[0].id)
  const stop = historyStops.find((s) => s.id === active) ?? historyStops[0]

  return (
    <section id="history" className="atlas" aria-label={t(ui.historyLabel)}>
      <div className="container atlas__head">
        <p className="atlas__kicker en">{copy.kickers.history}</p>
        <h2 className="atlas__title">
          <Bi text={ui.historyTitle} tone="display" align="center" />
        </h2>
        <p className="atlas__intro">
          <Bi text={historyIntro} align="center" />
        </p>
      </div>

      <div className="atlas__stage">
        <DeskMap lit={active} onSelect={setActive} />
      </div>

      <div className="atlas__reading">
        <p className="atlas__hint">
          <Bi text={copy.history.pickHint} tone="compact" align="center" />
        </p>
        <article className="atlas-node is-active" aria-live="polite">
          <p className="atlas-node__time">
            <Bi text={stop.timeLabel} tone="compact" />
          </p>
          <h3 className="atlas-node__title">
            <Bi text={stop.title} tone="display" />
          </h3>
          <p className="atlas-node__place">
            <Bi text={stop.placeLabel} tone="compact" />
          </p>
          <p className="atlas-node__body">
            <Bi text={stop.body} />
          </p>
          {stop.catNote && (
            <p className="atlas-node__cat">
              <span className="atlas-node__cat-tag">
                <Bi text={ui.catNote} tone="compact" row />
              </span>
              <Bi text={stop.catNote} />
            </p>
          )}
          {stop.sources.length > 0 && (
            <a className="atlas-node__src" href={`#source-${stop.sources[0]}`}>
              <Bi
                text={{
                  zh: `${(stop.sources.length > 1 ? copy.history.seeSources : copy.history.seeSource).zh} 〔${stop.sources.join(copy.listSep.zh)}〕`,
                  en: `${(stop.sources.length > 1 ? copy.history.seeSources : copy.history.seeSource).en} 〔${stop.sources.join(copy.listSep.en)}〕`,
                }}
                tone="compact"
              />
            </a>
          )}
        </article>
      </div>
    </section>
  )
}
