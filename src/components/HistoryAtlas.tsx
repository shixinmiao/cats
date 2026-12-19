import { useEffect, useRef, useState } from 'react'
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
  const [tip, setTip] = useState<string | null>(null)
  const nodeRefs = useRef<Record<string, HTMLElement | null>>({})
  const lit = tip ?? active

  // 节点中心越过视窗中部时点亮相应地图（双向有效，快速跨站直接显示最终站）。
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const id = (e.target as HTMLElement).dataset.stop
            if (id) setActive(id)
          }
        }
      },
      { rootMargin: '-48% 0px -48% 0px', threshold: 0 },
    )
    Object.values(nodeRefs.current).forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const scrollToStop = (id: string) => {
    nodeRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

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
        <DeskMap lit={lit} tip={tip} onTip={setTip} />
      </div>

      <div className="atlas__reading">
        <ol className="atlas__nodes">
          {historyStops.map((stop) => (
            <li
              key={stop.id}
              data-stop={stop.id}
              ref={(el) => {
                nodeRefs.current[stop.id] = el
              }}
              className={`atlas-node${lit === stop.id ? ' is-active' : ''}`}
            >
              <button
                type="button"
                className="atlas-node__time"
                onClick={() => scrollToStop(stop.id)}
              >
                <Bi text={stop.timeLabel} tone="compact" />
              </button>
              <h3 className="atlas-node__title">
                <Bi text={stop.title} tone="display" />
              </h3>
              <p className="atlas-node__place">
                <Bi text={stop.placeLabel} tone="compact" />
              </p>

              <p className="atlas-node__body">
                <Bi text={stop.body} />
              </p>
              <p className="atlas-node__cat">
                <span className="atlas-node__cat-tag">
                  <Bi text={ui.catNote} tone="compact" row />
                </span>
                <Bi text={stop.catNote} />
              </p>
              <a className="atlas-node__src" href="#sources">
                <Bi
                  text={{
                    zh: `${(stop.sources.length > 1 ? copy.history.seeSources : copy.history.seeSource).zh} 〔${stop.sources.join(copy.listSep.zh)}〕`,
                    en: `${(stop.sources.length > 1 ? copy.history.seeSources : copy.history.seeSource).en} 〔${stop.sources.join(copy.listSep.en)}〕`,
                  }}
                  tone="compact"
                />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
