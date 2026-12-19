import { CatHead } from './CatHead'
import { copy } from '../copy'
import { hero } from '../data/hero'
import { useLocale } from '../i18n/locale'
import { ui } from '../i18n/ui'
import { useReducedMotion } from '../hooks/useReducedMotion'
import './Hero.css'

export function Hero() {
  const reduced = useReducedMotion()
  const { lang, t } = useLocale()
  const title = hero.title[lang]
  const chars = Array.from(title)
  const animate = lang === 'zh' && !reduced

  return (
    <section id="top" className="hero" aria-label={t(ui.heroLabel)}>
      <div className="hero__copy container">
        <p className="hero__eyebrow en" aria-hidden="true">
          <span className="hero__eb-line">{copy.eyebrow.lead}</span>
          <span className="hero__cats">{copy.eyebrow.mark}</span>
          <span className="hero__eb-line">{copy.eyebrow.tail}</span>
        </p>
        <h1 className="hero__title" lang={lang === 'zh' ? 'zh-Hans' : 'en'}>
          {animate ? (
            <>
              <span className="visually-hidden">{title}</span>
              <span className="hero__title-vis" aria-hidden="true">
                {chars.map((c, i) => (
                  <span
                    key={i}
                    className="hero__char"
                    style={{ animationDelay: `${0.5 + i * 0.12}s` }}
                  >
                    {c}
                  </span>
                ))}
              </span>
            </>
          ) : (
            title
          )}
        </h1>
        <p className={`hero__subtitle${reduced ? ' is-static' : ''}`} lang={lang === 'zh' ? 'zh-Hans' : 'en'}>
          {hero.subtitle[lang]}
        </p>
      </div>

      {/* 首屏底部的大黑猫，「向下翻阅」贴在猫身下方 */}
      <div className="hero__cat">
        <CatHead />
        <a className={`hero__scroll${reduced ? ' is-static' : ''}`} href="#contents">
          {hero.scrollHint[lang]}
          <svg width="16" height="24" viewBox="0 0 16 24" aria-hidden="true">
            <path
              d="M8 1v20M2 15l6 6 6-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </section>
  )
}
