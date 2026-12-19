import { entryCards } from '../data/hero'
import { useLocale } from '../i18n/locale'
import { ui } from '../i18n/ui'
import { Bi } from './Bi'
import { MotionLoop } from './MotionLoop'
import './EntryCards.css'

export function EntryCards() {
  const { t } = useLocale()
  return (
    <section id="contents" className="entries" aria-label={t(ui.entriesLabel)}>
      <div className="container">
        <div className="entries__grid">
          {entryCards.map((c, i) => {
            return (
              <a key={c.id} className="folder" href={c.anchor}>
                <div className="folder__body">
                  <span className="folder__num en">
                    <i className="folder__sq" />
                    {String(i + 1).padStart(3, '0')}
                  </span>
                  <h3 className="folder__name">
                    <Bi text={c.name} tone="display" />
                  </h3>
                  <p className="folder__sub">
                    <Bi text={c.line} tone="compact" />
                  </p>

                  <div className="folder__window" aria-hidden="true">
                    <MotionLoop id={c.id} />
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
