import { useEffect, useRef } from 'react'
import { labCats, type LabCatId } from '../data/labCats'
import { useReducedMotion } from '../hooks/useReducedMotion'
import './LabCat.css'

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

export function LabCat({
  id,
  follow = true,
  idleBlink = true,
  decorative = false,
  label,
  className = '',
}: {
  id: LabCatId
  follow?: boolean
  idleBlink?: boolean
  decorative?: boolean
  label?: string
  className?: string
}) {
  const cat = labCats[id]
  const reduced = useReducedMotion()
  const svgRef = useRef<SVGSVGElement>(null)
  const eyesRef = useRef<SVGGElement>(null)
  const gaze = useRef({ x: 0, y: 0, tx: 0, ty: 0 })
  const blink = useRef({ until: 0, next: 2.4 })

  useEffect(() => {
    if (reduced || !follow) return
    const onMove = (e: PointerEvent) => {
      const svg = svgRef.current
      if (!svg) return
      const box = svg.getBoundingClientRect()
      if (!box.width || !box.height) return
      const nx = ((e.clientX - box.left) / box.width) * 2 - 1
      const ny = ((e.clientY - box.top) / box.height) * 2 - 1
      gaze.current.tx = clamp(nx, -1, 1)
      gaze.current.ty = clamp(ny, -1, 1)
    }
    const onLeave = () => {
      gaze.current.tx = 0
      gaze.current.ty = 0
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [follow, reduced])

  useEffect(() => {
    if (reduced) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const g = gaze.current
      g.x += (g.tx - g.x) * Math.min(1, dt * 8)
      g.y += (g.ty - g.y) * Math.min(1, dt * 8)
      const eyes = eyesRef.current
      if (eyes) {
        const maxX = cat.eyeShape === 'round' ? 1.6 : 1.15
        const maxY = cat.eyeShape === 'round' ? 1.3 : 1.4
        eyes.setAttribute('transform', `translate(${(g.x * maxX).toFixed(2)} ${(g.y * maxY).toFixed(2)})`)
        const b = blink.current
        b.next -= dt
        let lid = 1
        if (idleBlink) {
          if (b.until > 0) {
            b.until -= dt
            const t = 1 - Math.max(0, b.until) / 0.16
            lid = t < 0.5 ? 1 - t * 1.7 : 0.15 + (t - 0.5) * 1.7
            lid = clamp(lid, 0.12, 1)
            if (b.until <= 0) b.next = 2.6 + Math.random() * 2.4
          } else if (b.next <= 0) {
            b.until = 0.16
          }
        }
        eyes.style.transformOrigin = 'center'
        eyes.querySelectorAll<SVGElement>('.labcat__eye').forEach((el) => {
          el.style.transform = idleBlink ? `scaleY(${lid.toFixed(3)})` : ''
        })
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [cat.eyeShape, idleBlink, reduced])

  return (
    <svg
      ref={svgRef}
      className={`labcat ${className}`.trim()}
      viewBox="0 0 100 100"
      role={decorative ? 'presentation' : 'img'}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : label}
    >
      {cat.layers.map((layer, i) =>
        layer.paths.map((d, j) => <path key={`${i}-${j}`} d={d} fill={layer.fill} />),
      )}
      <g ref={eyesRef} className="labcat__eyes">
        {cat.eyes.map((eye, i) =>
          cat.eyeShape === 'round' ? (
            <ellipse
              key={i}
              className="labcat__eye"
              cx={eye.cx}
              cy={eye.cy}
              rx={(eye.rx + eye.ry) / 2}
              ry={(eye.rx + eye.ry) / 2}
              fill={cat.eyeFill}
            />
          ) : (
            <rect
              key={i}
              className="labcat__eye"
              x={eye.cx - eye.rx}
              y={eye.cy - eye.ry}
              width={eye.rx * 2}
              height={eye.ry * 2}
              rx={Math.min(eye.rx, eye.ry)}
              fill={cat.eyeFill}
            />
          ),
        )}
      </g>
    </svg>
  )
}
