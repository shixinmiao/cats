import { useEffect, useRef, useState } from 'react'
import { manifestos } from '../data/hero'
import { useLocale } from '../i18n/locale'
import { ui } from '../i18n/ui'
import { Bi } from './Bi'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useSound } from '../context/SoundContext'
import './Manifestos.css'

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

export function Manifestos() {
  const { t } = useLocale()
  const reduced = useReducedMotion()
  const sound = useSound()
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLOListElement>(null)
  const activeRef = useRef(0)
  const [active, setActive] = useState(0)
  const N = manifestos.length

  // 背景钉住一屏。滚动只推动文字：上一条从上缘淡出，下一条从下缘淡入。
  // 第三条居中之后，钉住结束，后面的章节自然接上。
  useEffect(() => {
    if (reduced) return
    let raf: number | null = null
    const update = () => {
      raf = null
      const el = sectionRef.current
      const track = trackRef.current
      if (!el || !track) return
      const panelH = (track.firstElementChild as HTMLElement | null)?.offsetHeight ?? 0
      if (!panelH) return
      const travel = el.offsetHeight - window.innerHeight
      const p = travel <= 0 ? 0 : clamp(-el.getBoundingClientRect().top / travel, 0, 1)
      const gidx = p * (N - 1)
      track.style.transform = `translateY(${(-gidx * panelH).toFixed(1)}px)`
      const act = clamp(Math.round(gidx), 0, N - 1)
      if (act !== activeRef.current) {
        if (act > activeRef.current) sound.playPaper()
        activeRef.current = act
        setActive(act)
      }
    }
    const onScroll = () => {
      if (raf == null) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [reduced, N, sound])

  const scrollToIndex = (i: number) => {
    const el = sectionRef.current
    if (!el || N < 2) return
    const travel = el.offsetHeight - window.innerHeight
    const y = el.offsetTop + (i / (N - 1)) * travel
    window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' })
  }

  if (reduced) {
    return (
      <section className="manifestos reel reel--static" aria-label={t(ui.manifestosLabel)}>
        <div className="container">
          <ol className="reel__static">
            {manifestos.map((_, i) => (
              <li key={i}>
                <Panel index={i} />
              </li>
            ))}
          </ol>
        </div>
      </section>
    )
  }

  return (
    <section
      ref={sectionRef}
      className="manifestos reel"
      style={{ ['--steps' as string]: N - 1 }}
      aria-label={t(ui.manifestosLabel)}
    >
      <div className="reel__sticky">
        <div className="reel__row">
          <div className="reel__spine" role="tablist" aria-label={t(ui.notesLabel)}>
            {manifestos.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={active === i}
                className={`reel__tick${active === i ? ' is-active' : ''}`}
                onClick={() => scrollToIndex(i)}
              >
                <i />
                <b className="en">{String(i + 1).padStart(2, '0')}</b>
              </button>
            ))}
          </div>
          <div className="reel__window">
            <ol ref={trackRef} className="reel__track">
              {manifestos.map((_, i) => (
                <li key={i} className="reel__panel" aria-hidden={active !== i}>
                  <Panel index={i} />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

function Panel({ index }: { index: number }) {
  const m = manifestos[index]
  return (
    <>
      <span className="reel__num en">{String(index + 1).padStart(2, '0')}</span>
      <blockquote className="reel__claim">
        <Bi text={m.claim} tone="display" />
      </blockquote>
      <p className="reel__note">
        <Bi text={m.note} rich />
      </p>
      <p className="reel__media">
        <Bi text={m.media} tone="compact" />
      </p>
    </>
  )
}
