import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { copy } from '../copy'
import { useLocale } from '../i18n/locale'
import { ui } from '../i18n/ui'
import { MARKS, SHEET_H, SHEET_W, paintChrome, paintTerrain } from '../map/worldMap'
import { Bi as BiText } from './Bi'
import './DeskMap.css'

// 一张奶油色纸面世界地图。收起时叠在画面中央，悬停后向两侧展开。
// 站点按真实经纬度投影到 1000 × 620 的印面上。

export function DeskMap({
  lit,
  onSelect,
}: {
  lit: string
  onSelect: (id: string) => void
}) {
  const { t, lang } = useLocale()
  const deskRef = useRef<HTMLDivElement>(null)
  const foldRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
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
    paintTerrain(tctx, W, H)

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
    if (cover) cover.style.backgroundImage = 'none'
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
      // Separate stacked faces while they move; rest at 0 only when fully flat.
      const lift = (angle: number) => {
        const a = Math.min(Math.PI, Math.max(0, Math.abs(angle)))
        if (a < 0.008) return '0.00px'
        return `${(0.7 + Math.sin(a) * 2.6).toFixed(2)}px`
      }
      root.style.setProperty('--hz', lift(half))
      root.style.setProperty('--lz', lift(left))
      root.style.setProperty('--rz', lift(right))
      root.querySelectorAll<HTMLElement>('.panel').forEach((panel) => {
        const row = Number(panel.dataset.row)
        const col = Number(panel.dataset.col)
        const side = col === 0 ? left : col === 2 ? right : 0
        const facing = row === 1 ? half : 0
        // Swap the printed face at the edge-on point, where the change is least visible.
        if (facing <= Math.PI / 2 && side <= Math.PI / 2) panel.setAttribute('data-ink', '')
        else panel.removeAttribute('data-ink')
        // Folded wings sit over the printed centre. Keep them out until they
        // turn edge-on, then let them swing open with the map face.
        if (col !== 1 && side > Math.PI / 2) panel.setAttribute('data-hold', '')
        else panel.removeAttribute('data-hold')
      })
      if (half > Math.PI - 0.05) root.setAttribute('data-shut', '')
      else root.removeAttribute('data-shut')
      // Fade the flat sheet in only after the folds have settled, so the 3D
      // panels and the printed sheet do not shimmer against each other.
      const settled = half < 0.02 && left < 0.02 && right < 0.02
      const sheet = settled ? Math.max(0, Math.min(1, (next - 0.985) / 0.015)) : 0
      root.style.setProperty('--sheet', sheet.toFixed(3))
      if (settled && sheet >= 0.999) root.setAttribute('data-flat', '')
      else root.removeAttribute('data-flat')
    }
    const start = openRef.current ? 1 : 0
    T = start
    apply(start)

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
      aim(0)
    })
    io.observe(root)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])

  const unfold = () => {
    if (openRef.current) return
    openRef.current = true
    setOpen(true)
    aimRef.current(1)
  }

  return (
    <div className="desk" ref={deskRef}>
      <div
        ref={foldRef}
        className={`fold${open ? ' is-open' : ''}`}
        onMouseOver={(e) => {
          if (!canHover.current || openRef.current) return
          if ((e.target as HTMLElement).closest('.panel')) unfold()
        }}
        onClick={(e) => {
          const hit = (e.target as HTMLElement).closest('.sheet__pin')
          if (canHover.current || hit) return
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
                      {row === 1 && col === 1 && <span className="cover__hint">Hover</span>}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="sheet">
        {MARKS.map((mark) => (
          <button
            key={mark.id}
            type="button"
            data-pin={mark.id}
            data-side={mark.side}
            data-nudge={mark.nudge}
            className={`sheet__pin sheet__pin--${mark.kind}${lit === mark.id ? ' is-lit' : ''}`}
            style={{ left: `${(mark.x / SHEET_W) * 100}%`, top: `${(mark.y / SHEET_H) * 100}%` }}
            aria-pressed={lit === mark.id}
            onClick={(e) => {
              e.preventDefault()
              onSelect(mark.id)
            }}
          >
            <i />
            <span>{t(mark.label)}</span>
          </button>
        ))}
        </div>
      </div>

      <ul className="desk__legend" aria-label={t(ui.legendLabel)}>
        <li>
          <i className="desk__swatch desk__swatch--find" />
          <BiText text={ui.findspot} tone="compact" row />
        </li>
        <li>
          <i className="desk__swatch desk__swatch--area" />
          <BiText text={ui.area} tone="compact" row />
        </li>
        <li>
          <i className="desk__swatch desk__swatch--infer" />
          <BiText text={ui.inferred} tone="compact" row />
        </li>
      </ul>
    </div>
  )
}
