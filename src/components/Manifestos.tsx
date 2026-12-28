import { useEffect, useRef, useState, type RefObject } from 'react'
import { galleryPrints } from '../data/catPrints'
import { manifestos } from '../data/hero'
import { useLocale } from '../i18n/locale'
import { ui } from '../i18n/ui'
import { Bi } from './Bi'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useSound } from '../context/SoundContext'
import './Manifestos.css'

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

type PrintBox = { x: number; y: number; w: number; h: number }

function fadeOpacity(y: number, h: number, vh: number) {
  const top = y
  const bottom = y + h
  if (bottom < -8 || top > vh + 8) return 0
  const enter = clamp((vh + 12 - top) / (vh * 0.2), 0, 1)
  const leave = clamp((bottom - 56) / (vh * 0.16), 0, 1)
  return Math.min(enter, leave)
}

function hash(i: number, salt: number) {
  let x = (i + 1) * 374761393 + salt * 668265263
  x = Math.imul(x ^ (x >>> 13), 1274126177)
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296
}

function layoutPrints(vw: number, vh: number, photoMove: number): PrintBox[] {
  const n = galleryPrints.length
  const span = vh + photoMove
  const cols = vw < 700 ? 3 : vw < 1100 ? 4 : 5
  const rows = Math.ceil(n / cols)
  const cellW = vw / cols
  const cellH = span / rows
  const maxW = vw < 700 ? 68 : 108
  const slots = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(hash(i, 9) * (i + 1))
    const swap = slots[i]
    slots[i] = slots[j]
    slots[j] = swap
  }

  return galleryPrints.map((print, i) => {
    const w = Math.round(maxW * print.scale)
    const h = Math.round(w / print.aspect)
    const slot = slots[i]
    const col = slot % cols
    const row = Math.floor(slot / cols)
    const brick = (row % 2) * cellW * 0.28
    let x = col * cellW + brick + hash(i, 1) * Math.max(8, cellW - w - brick * 0.4)
    let y = row * cellH + hash(i, 2) * Math.max(12, cellH - h)
    // 白猫照片原先压在第三张观察卡正文上，改放到右上角。
    if (print.src.endsWith('04.jpg')) {
      const margin = vw < 700 ? 14 : 28
      x = vw - w - margin
      y = Math.max(vh * 0.08, y - vh * 0.38)
    }
    // 睡猫照片原先压在第一张观察卡标题和正文上，改放到屏幕右侧。
    if (print.src.endsWith('06.jpg')) {
      const margin = vw < 700 ? 14 : 28
      x = vw - w - margin
      if (vw < 700) y = Math.max(vh * 0.1, y - vh * 0.14)
    }
    return {
      x: clamp(x, -w * 0.18, vw - w * 0.82),
      y,
      w,
      h,
    }
  })
}

function CatGallery({
  galleryRef,
  staticMode = false,
}: {
  galleryRef?: RefObject<HTMLDivElement>
  staticMode?: boolean
}) {
  return (
    <div
      ref={galleryRef}
      className={`reel__gallery${staticMode ? ' reel__gallery--static' : ''}`}
      aria-hidden="true"
    >
      {galleryPrints.map((print, i) => (
        <img
          key={`${print.src}-${i}`}
          className="reel__print"
          src={print.src}
          alt=""
          draggable={false}
        />
      ))}
    </div>
  )
}

export function Manifestos() {
  const { t } = useLocale()
  const reduced = useReducedMotion()
  const sound = useSound()
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLOListElement>(null)
  const galleryRef = useRef<HTMLDivElement>(null)
  const layoutRef = useRef<{ photoMove: number; boxes: PrintBox[] }>({
    photoMove: 0,
    boxes: [],
  })
  const activeRef = useRef(0)
  const [active, setActive] = useState(0)
  const N = manifestos.length

  // 背景钉住一屏。滚动只推动文字：上一条从上缘淡出，下一条从下缘淡入。
  // 第三条居中之后，钉住结束，后面的章节自然接上。
  // 小照片铺在整块画布上，比文字走得略快，进出画面时渐显渐隐。
  useEffect(() => {
    if (reduced) return
    let raf: number | null = null

    const place = () => {
      const section = sectionRef.current
      const track = trackRef.current
      const gallery = galleryRef.current
      if (!section || !track || !gallery) return
      const panelH = (track.firstElementChild as HTMLElement | null)?.offsetHeight ?? 0
      if (!panelH) return
      const textMove = (N - 1) * panelH
      const photoMove = textMove * 1.28
      const boxes = layoutPrints(window.innerWidth, window.innerHeight, photoMove)
      const prints = gallery.querySelectorAll<HTMLImageElement>('.reel__print')
      boxes.forEach((box, i) => {
        const img = prints[i]
        if (!img) return
        img.style.width = `${box.w}px`
        img.style.height = `${box.h}px`
        img.style.left = `${box.x}px`
        img.style.top = `${box.y}px`
      })
      layoutRef.current = { photoMove, boxes }
    }

    const update = () => {
      raf = null
      const el = sectionRef.current
      const track = trackRef.current
      const gallery = galleryRef.current
      if (!el || !track || !gallery) return
      const panelH = (track.firstElementChild as HTMLElement | null)?.offsetHeight ?? 0
      if (!panelH) return
      const travel = el.offsetHeight - window.innerHeight
      const p = travel <= 0 ? 0 : clamp(-el.getBoundingClientRect().top / travel, 0, 1)
      const gidx = p * (N - 1)
      track.style.transform = `translateY(${(-gidx * panelH).toFixed(1)}px)`
      const { photoMove, boxes } = layoutRef.current
      const prints = gallery.querySelectorAll<HTMLImageElement>('.reel__print')
      const sticky = el.querySelector('.reel__sticky')
      const origin = sticky instanceof HTMLElement ? sticky.getBoundingClientRect().top : 0
      boxes.forEach((box, i) => {
        const img = prints[i]
        if (!img) return
        const localY = box.y - p * photoMove
        img.style.top = `${localY.toFixed(1)}px`
        img.style.opacity = fadeOpacity(origin + localY, box.h, window.innerHeight).toFixed(3)
      })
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
    const onResize = () => {
      place()
      onScroll()
    }
    place()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [reduced, N, sound])

  useEffect(() => {
    if (!reduced) return
    const section = sectionRef.current
    const gallery = section?.querySelector('.reel__gallery')
    if (!(section instanceof HTMLElement) || !(gallery instanceof HTMLElement)) return
    const placeStatic = () => {
      const boxes = layoutPrints(window.innerWidth, section.offsetHeight, section.offsetHeight * 0.35)
      const prints = gallery.querySelectorAll<HTMLImageElement>('.reel__print')
      boxes.forEach((box, i) => {
        const img = prints[i]
        if (!img) return
        img.style.width = `${box.w}px`
        img.style.height = `${box.h}px`
        img.style.left = `${box.x}px`
        img.style.top = `${Math.min(box.y, section.offsetHeight - box.h - 16)}px`
        img.style.opacity = '0.9'
      })
    }
    placeStatic()
    window.addEventListener('resize', placeStatic)
    return () => window.removeEventListener('resize', placeStatic)
  }, [reduced])

  const scrollToIndex = (i: number) => {
    const el = sectionRef.current
    if (!el || N < 2) return
    const travel = el.offsetHeight - window.innerHeight
    const y = el.offsetTop + (i / (N - 1)) * travel
    window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' })
  }

  if (reduced) {
    return (
      <section
        ref={sectionRef}
        className="manifestos reel reel--static"
        aria-label={t(ui.manifestosLabel)}
      >
        <CatGallery staticMode />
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
        <CatGallery galleryRef={galleryRef} />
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
      {m.media && (
        <p className="reel__media">
          <Bi text={m.media} tone="compact" />
        </p>
      )}
    </>
  )
}
