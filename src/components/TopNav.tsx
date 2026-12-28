import { useEffect, useState } from 'react'
import { copy } from '../copy'
import { useSound } from '../context/SoundContext'
import { Bi } from './Bi'
import { useLocale } from '../i18n/locale'
import { ui } from '../i18n/ui'
import './TopNav.css'

const LINKS = ui.links

export function TopNav({ active }: { active: string }) {
  const sound = useSound()
  const { lang, setLang, t } = useLocale()
  const [menuOpen, setMenuOpen] = useState(false)

  // 打开目录时锁滚动
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className="topnav">
      <div className="topnav__inner container">
        <a className="topnav__brand" href="#top" aria-label={t(ui.brandHome)}>
          {copy.brand}
        </a>

        <nav className="topnav__links" aria-label={t(ui.navLabel)}>
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={active === l.href.slice(1) ? 'is-active' : ''}
              aria-current={active === l.href.slice(1) ? 'true' : undefined}
            >
              <Bi text={l.label} tone="compact" align="center" />
            </a>
          ))}
        </nav>

        <div className="topnav__actions">
          <div className="topnav__lang" role="group" aria-label={t(ui.langGroup)}>
            <button
              type="button"
              aria-pressed={lang === 'zh'}
              aria-label={t(ui.langZh)}
              onClick={() => setLang('zh')}
            >
              {copy.langFace.zh}
            </button>
            <button
              type="button"
              aria-pressed={lang === 'en'}
              aria-label={t(ui.langEn)}
              onClick={() => setLang('en')}
            >
              {copy.langFace.en}
            </button>
          </div>
          <button
            type="button"
            className="topnav__sound"
            onClick={sound.toggle}
            aria-pressed={sound.enabled}
            aria-label={t(sound.enabled ? ui.soundOn : ui.soundOff)}
          >
            <SoundIcon on={sound.enabled} />
          </button>

          <button
            type="button"
            className="topnav__menu-btn"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={t(ui.openMenu)}
          >
            <Bi text={menuOpen ? ui.closeMenu : ui.menu} tone="compact" align="center" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="topnav__menu" role="dialog" aria-label={t(ui.menuDialog)}>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
              <Bi text={l.label} tone="compact" />
            </a>
          ))}
        </div>
      )}
    </header>
  )
}

function SoundIcon({ on }: { on: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 9v6h4l5 4V5L8 9H4z"
        fill="currentColor"
      />
      {on ? (
        <path
          d="M16 8c1.5 1 1.5 7 0 8M18.5 6c3 2 3 10 0 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M16 9l5 6M21 9l-5 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  )
}
