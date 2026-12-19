import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { copy } from '../copy'
import { historyStops } from '../data/history'
import type { Bi } from '../data/types'
import { useLocale } from '../i18n/locale'
import { ui } from '../i18n/ui'
import { Bi as BiText } from './Bi'
import './DeskMap.css'

// 一张奶油色纸面地图。收起时叠在画面中央，悬停后向两侧展开。
// 坐标在 1000 × 620 的印面上。

const SHEET_W = 1000
const SHEET_H = 620

const EUROPE = 'M48 118 C120 62 210 74 268 108 C300 128 292 176 312 214 C332 248 378 228 402 176 C428 118 486 126 528 168 C558 198 548 246 500 262 C430 286 360 250 300 268 C230 290 150 246 96 210 C52 180 18 156 48 118 Z'
const AFRICA = 'M36 448 C92 392 190 404 286 422 C360 436 430 408 498 428 C548 444 568 502 540 556 C500 612 340 636 180 608 C70 588 8 520 36 448 Z'
const CYPRUS = 'M392 324 C424 306 476 312 472 342 C464 366 420 370 398 350 C384 336 378 330 392 324 Z'
const ASIA = 'M648 168 C700 86 812 58 902 96 C968 124 996 206 958 286 C922 358 840 386 762 352 C692 322 656 256 662 196 C664 178 630 196 648 168 Z'

const LAND = [EUROPE, AFRICA, CYPRUS, ASIA]

const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]

type Kind = 'find' | 'infer' | 'scene'

type Mark = {
  id: string
  x: number
  y: number
  kind: Kind
  label: Bi
  side?: 'left'
}

const MARKS: Mark[] = [
  { id: 'cyprus', x: 434, y: 340, kind: 'find', label: copy.maps.cyprusPlace },
  { id: 'egypt', x: 500, y: 468, kind: 'find', label: copy.maps.egyptPlace },
  { id: 'mediterranean', x: 250, y: 318, kind: 'infer', label: copy.maps.medPin, side: 'left' },
  { id: 'eurasia', x: 820, y: 214, kind: 'find', label: copy.maps.shaanxi },
  { id: 'street', x: 895, y: 448, kind: 'scene', label: copy.maps.nowPin },
]

const TRAIL = ['cyprus', 'egypt', 'mediterranean', 'eurasia', 'street']

function relief(x: number, y: number, w: number, h: number) {
  const nx = x / w
  const ny = y / h
  const broad =
    0.4 +
    0.38 * Math.sin(nx * 6.2 + ny * 1.4) * Math.cos(ny * 5.1 - 0.4) +
    0.22 * Math.sin(nx * 11.0 - ny * 7.6)
  const fine = 0.06 * Math.sin(nx * 23.0 + ny * 19.0)
  return Math.min(1, Math.max(0, broad + fine))
}

const INK = '#27387f'
const WASH = 'rgba(39, 56, 127, 0.32)'
const DOT = 2.4

function paintInto(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, w, h)

  const mask = document.createElement('canvas')
  mask.width = w
  mask.height = h
  const mctx = mask.getContext('2d')
  if (!mctx) return
  mctx.scale(w / SHEET_W, h / SHEET_H)
  mctx.fillStyle = '#fff'
  for (const d of LAND) mctx.fill(new Path2D(d))
  mctx.globalCompositeOperation = 'destination-out'
  mctx.strokeStyle = '#000'
  mctx.lineWidth = 7
  mctx.lineCap = 'round'
  mctx.beginPath()
  mctx.moveTo(492, 446)
  mctx.bezierCurveTo(486, 500, 498, 550, 508, 600)
  mctx.stroke()

  const pixels = mctx.getImageData(0, 0, w, h).data
  const cell = 5
  const nx = Math.ceil(w / cell)
  const ny = Math.ceil(h / cell)
  const elev = new Float32Array(nx * ny)
  const at = (i: number, j: number) => {
    if (i < 0 || j < 0 || i >= nx || j >= ny) return 0
    return elev[j * nx + i]
  }
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      const x = Math.min(w - 1, Math.round(i * cell + cell / 2))
      const y = Math.min(h - 1, Math.round(j * cell + cell / 2))
      elev[j * nx + i] = pixels[(y * w + x) * 4 + 3] > 128 ? relief(x, y, w, h) : 0
    }
  }

  ctx.fillStyle = WASH
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      const e = at(i, j)
      if (e <= 0) continue
      const coast =
        at(i + 1, j) <= 0 || at(i - 1, j) <= 0 || at(i, j + 1) <= 0 || at(i, j - 1) <= 0
      const t = (B4[(j & 3) * 4 + (i & 3)] + 0.5) / 16
      const lifted = Math.max(0, (e - 0.32) / 0.68)
      const grain = lifted * lifted * 0.82
      if (coast || grain > t) ctx.fillRect(i * cell, j * cell, DOT, DOT)
    }
  }
}

function paintChrome(ctx: CanvasRenderingContext2D, w: number, h: number, title: string) {
  const sx = w / SHEET_W
  const sy = h / SHEET_H
  const dot = (x: number, y: number) => ctx.fillRect(x * sx, y * sy, DOT, DOT)

  ctx.fillStyle = 'rgba(39, 56, 127, 0.16)'
  for (const y of [186, 372, 496]) {
    for (let x = 36; x <= 964; x += 18) dot(x, y)
  }
  for (const x of [250, 500, 750]) {
    for (let y = 28; y <= 592; y += 18) dot(x, y)
  }

  ctx.fillStyle = INK
  const marks = TRAIL.map((id) => MARKS.find((m) => m.id === id)!)
  for (let i = 0; i < marks.length - 1; i++) {
    const a = marks[i]
    const b = marks[i + 1]
    const len = Math.hypot(b.x - a.x, b.y - a.y)
    const n = Math.max(2, Math.round(len / 16))
    for (let k = 0; k <= n; k++) dot(a.x + ((b.x - a.x) * k) / n, a.y + ((b.y - a.y) * k) / n)
  }

  ctx.fillStyle = WASH
  ctx.font = '700 20px Alexandria, "Microsoft YaHei", sans-serif'
  ctx.fillText(title, 28 * sx, 592 * sy)
}

export function DeskMap({
  lit,
  tip,
  onTip,
}: {
  lit: string
  tip: string | null
  onTip: (id: string | null) => void
}) {
  const { t, lang } = useLocale()
  const foldRef = useRef<HTMLDivElement>(null)
  const sheetRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLElement>(null)
  const [cardPos, setCardPos] = useState({ left: 16, top: 16 })
  const [open, setOpen] = useState(false)
  const cardId = useId()
  const canHover = useRef(true)
  const openRef = useRef(false)
  const aimRef = useRef<(to: number) => void>(() => {})

  useEffect(() => {
    canHover.current = window.matchMedia('(hover: hover)').matches
  }, [])

  useEffect(() => {
    const W = 1500
    const H = Math.round((W * SHEET_H) / SHEET_W)
    const terrain = document.createElement('canvas')
    terrain.width = W
    terrain.height = H
    const tctx = terrain.getContext('2d')
    if (!tctx) return
    paintInto(tctx, W, H)

    const full = document.createElement('canvas')
    full.width = W
    full.height = H
    const fctx = full.getContext('2d')
    if (!fctx) return
    fctx.drawImage(terrain, 0, 0)
    paintChrome(fctx, W, H, t(copy.maps.sheetTitle))

    const root = foldRef.current
    if (!root) return
    const sw = W / 3
    const sh = H / 2
    const slice = document.createElement('canvas')
    slice.width = sw
    slice.height = sh
    const sctx = slice.getContext('2d')
    if (!sctx) return
    root.querySelectorAll<HTMLElement>('.panel__front').forEach((face, i) => {
      const col = i % 3
      const row = Math.floor(i / 3)
      sctx.clearRect(0, 0, sw, sh)
      sctx.drawImage(full, col * sw, row * sh, sw, sh, 0, 0, sw, sh)
      face.style.backgroundImage = `url(${slice.toDataURL()})`
    })

    const cover = root.querySelector<HTMLElement>('.is-cover')
    if (cover) {
      sctx.clearRect(0, 0, sw, sh)
      sctx.drawImage(terrain, 0, 0, W, H, sw * 0.16, sh * 0.08, sw * 0.68, sh * 0.62)
      cover.style.backgroundImage = `url(${slice.toDataURL()})`
      cover.style.backgroundSize = '100% 100%'
      cover.style.backgroundRepeat = 'no-repeat'
    }
  }, [lang, t])

  useLayoutEffect(() => {
    const root = foldRef.current
    if (!root) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const windows: Array<[number, number]> = [
      [0, 0.5],
      [0.27, 0.76],
      [0.5, 1],
    ]
    let T = 0
    let raf = 0
    let tw: { t0: number; T0: number; v0: number; T1: number; D: number } | null = null

    const smooth = (u: number) => u * u * u * (u * (u * 6 - 15) + 10)
    const laid = (angle: number) => {
      const q = Math.max(0, Math.min(1, 1 - angle / Math.PI))
      return q * q * (3 - 2 * q)
    }
    const apply = (next: number) => {
      const ang = windows.map(([a, b]) => Math.PI * (1 - smooth(Math.max(0, Math.min(1, (next - a) / (b - a))))))
      const [half, right, left] = ang
      root.style.setProperty('--half', `${(half * 180) / Math.PI}deg`)
      root.style.setProperty('--right', `${(-right * 180) / Math.PI}deg`)
      root.style.setProperty('--left', `${(left * 180) / Math.PI}deg`)
      root.style.setProperty('--tx', `${(100 / 6) * (laid(left) - laid(right))}%`)
      root.style.setProperty('--ty', `${25 * (1 - laid(half))}%`)
      // A flat z-index flattens the two halves into one layer, so the printed
      // face shows through before it has turned. Lift only while coplanar.
      root.style.setProperty('--hz', `${half > Math.PI * 0.75 ? 3 : 0}px`)
      root.style.setProperty('--lz', `${left > Math.PI / 2 ? 2 : 0}px`)
      root.style.setProperty('--rz', `${right > Math.PI / 2 ? 2 : 0}px`)
      root.querySelectorAll<HTMLElement>('.panel').forEach((panel) => {
        const row = Number(panel.dataset.row)
        const col = Number(panel.dataset.col)
        const side = col === 0 ? left : col === 2 ? right : 0
        const facing = row === 1 ? half : 0
        // Dots belong to the face that is actually turned toward the camera.
        if (facing < Math.PI / 2 && side < Math.PI / 2) panel.setAttribute('data-ink', '')
        else panel.removeAttribute('data-ink')
        // A wing still lying on the panel beneath it shares that plane, so its
        // print z-fights through. Keep it out until it has actually swung clear.
        if (col !== 1 && side > Math.PI - 0.18) panel.setAttribute('data-hold', '')
        else panel.removeAttribute('data-hold')
      })
      if (half > Math.PI - 0.05) root.setAttribute('data-shut', '')
      else root.removeAttribute('data-shut')
      if (next > 0.995) root.setAttribute('data-flat', '')
      else root.removeAttribute('data-flat')
    }
    apply(0)

    const frame = (now: number) => {
      if (!tw) return
      const s = Math.min(1, (now - tw.t0) / 1000 / tw.D)
      if (s >= 1) T = tw.T1
      else {
        const d = tw.T1 - tw.T0
        const v0 = tw.v0 * tw.D
        const c3 = 10 * d - 6 * v0
        const c4 = -15 * d + 8 * v0
        const c5 = 6 * d - 3 * v0
        T = tw.T0 + v0 * s + c3 * s ** 3 + c4 * s ** 4 + c5 * s ** 5
      }
      apply(T)
      raf = s < 1 ? requestAnimationFrame(frame) : 0
    }

    const aim = (T1: number) => {
      if (T1 < 1) root.removeAttribute('data-flat')
      if (reduce || Math.abs(T1 - T) < 0.001) {
        T = T1
        tw = null
        cancelAnimationFrame(raf)
        raf = 0
        apply(T)
        return
      }
      const dist = Math.max(0.001, Math.abs(T1 - T))
      const D = Math.max(0.45, (T1 > T ? 2.3 : 2.5) * dist ** 0.6)
      tw = { t0: performance.now(), T0: T, v0: (0.9 * (T1 - T)) / D, T1, D }
      if (!raf) raf = requestAnimationFrame(frame)
    }
    aimRef.current = aim

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting || !openRef.current) return
      openRef.current = false
      setOpen(false)
      onTip(null)
      aim(0)
    })
    io.observe(root)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [onTip])

  useLayoutEffect(() => {
    const sheet = sheetRef.current
    const card = cardRef.current
    if (!sheet || !card || !tip) return
    const pin = sheet.querySelector<HTMLElement>(`[data-pin="${tip}"]`)
    if (!pin) return
    const sr = sheet.getBoundingClientRect()
    const pr = pin.getBoundingClientRect()
    const cr = card.getBoundingClientRect()
    const cx = pr.left - sr.left + pr.width / 2
    const cy = pr.top - sr.top + pr.height / 2
    let left = cx + 18
    let top = cy - cr.height / 2
    if (left + cr.width > sr.width - 8) left = cx - cr.width - 18
    if (top < 8) top = 8
    if (top + cr.height > sr.height - 8) top = Math.max(8, sr.height - cr.height - 8)
    setCardPos({ left, top })
  }, [tip, lang])

  const stop = historyStops.find((s) => s.id === tip)

  const unfold = () => {
    if (openRef.current) return
    openRef.current = true
    setOpen(true)
    aimRef.current(1)
  }

  return (
    <div className="desk">
      <div
        ref={foldRef}
        className={`fold${open ? ' is-open' : ''}`}
        onMouseOver={(e) => {
          if (!canHover.current || openRef.current) return
          if ((e.target as HTMLElement).closest('.panel')) unfold()
        }}
        onClick={(e) => {
          if (canHover.current) return
          if ((e.target as HTMLElement).closest('.sheet__pin, .sheet__card')) return
          unfold()
        }}
      >
        <div className="fold__scene">
          <div className="book">
            {([0, 1] as const).map((row) => (
              <div key={row} className={`book__half book__half--${row ? 'bottom' : 'top'}`}>
                {(['left', 'mid', 'right'] as const).map((side, col) => (
                  <div key={side} className={`panel panel--${side}`} data-row={row} data-col={col}>
                    <div className="panel__face panel__front" />
                    <div className={`panel__face panel__back${row === 1 && col === 1 ? ' is-cover' : ''}`}>
                      {row === 1 && col === 1 && <span className="cover__title">{t(copy.maps.sheetTitle)}</span>}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="sheet" ref={sheetRef}>

        {MARKS.map((mark) => (
          <button
            key={mark.id}
            type="button"
            data-pin={mark.id}
            data-side={mark.side}
            className={`sheet__pin sheet__pin--${mark.kind}${lit === mark.id ? ' is-lit' : ''}${tip === mark.id ? ' is-open' : ''}`}
            style={{ left: `${(mark.x / SHEET_W) * 100}%`, top: `${(mark.y / SHEET_H) * 100}%` }}
            aria-expanded={tip === mark.id}
            aria-controls={cardId}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') onTip(mark.id)
            }}
            onFocus={() => onTip(mark.id)}
            onClick={(e) => {
              e.preventDefault()
              onTip(tip === mark.id && !canHover.current ? null : mark.id)
            }}
          >
            <i />
            <span>{t(mark.label)}</span>
          </button>
        ))}

        <article
          ref={cardRef}
          id={cardId}
          className={`sheet__card${stop ? ' is-open' : ''}`}
          style={{ left: cardPos.left, top: cardPos.top }}
          hidden={!stop}
        >
          {stop && (
            <>
              <p className="sheet__card-time">
                <BiText text={stop.timeLabel} tone="compact" />
              </p>
              <h3 className="sheet__card-title">
                <BiText text={stop.title} tone="display" />
              </h3>
              <p className="sheet__card-place">
                <BiText text={stop.placeLabel} tone="compact" />
              </p>
              <p className="sheet__card-body">
                <BiText text={stop.body} />
              </p>
              <p className="sheet__card-cat">
                <span>
                  <BiText text={ui.catNote} tone="compact" row />
                </span>
                <BiText text={stop.catNote} />
              </p>
              <a className="sheet__card-src" href="#sources">
                <BiText
                  text={{
                    zh: `${(stop.sources.length > 1 ? copy.history.seeSources : copy.history.seeSource).zh} 〔${stop.sources.join(copy.listSep.zh)}〕`,
                    en: `${(stop.sources.length > 1 ? copy.history.seeSources : copy.history.seeSource).en} 〔${stop.sources.join(copy.listSep.en)}〕`,
                  }}
                  tone="compact"
                />
              </a>
            </>
          )}
        </article>
        </div>
      </div>

      <ul className="desk__legend" aria-label={t(ui.legendLabel)}>
        <li>
          <i className="desk__swatch desk__swatch--find" />
          <BiText text={ui.findspot} tone="compact" row />
        </li>
        <li>
          <i className="desk__swatch desk__swatch--infer" />
          <BiText text={ui.inferred} tone="compact" row />
        </li>
        <li>
          <i className="desk__swatch desk__swatch--scene" />
          <BiText text={ui.schematic} tone="compact" row />
        </li>
      </ul>
    </div>
  )
}
