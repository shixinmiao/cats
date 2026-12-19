import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { LOOP, cardLoops, palette, type Palette } from '../motion/scenarioLoops'

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number, P: Palette) => void

export function MotionLoop({ id }: { id: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  const draw: Draw = cardLoops[id] ?? cardLoops.history

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let running = true
    const paint = (t: number) => {
      const rect = canvas.getBoundingClientRect()
      const w = rect.width
      const h = rect.height
      if (w < 2 || h < 2) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const bw = Math.round(w * dpr)
      const bh = Math.round(h * dpr)
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw
        canvas.height = bh
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = palette.bg
      ctx.fillRect(0, 0, w, h)
      draw(ctx, w, h, t, palette)
    }

    const frame = (now: number) => {
      if (!running) return
      paint((now / 1000) % LOOP)
      raf = requestAnimationFrame(frame)
    }

    if (reduced) {
      paint(0)
      return () => {
        running = false
      }
    }

    const io = new IntersectionObserver((entries) => {
      const visible = entries.some((e) => e.isIntersecting)
      if (visible && !raf) raf = requestAnimationFrame(frame)
      else if (!visible) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    })
    io.observe(canvas)
    raf = requestAnimationFrame(frame)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [draw, reduced])

  return <canvas ref={canvasRef} className="motion-loop" />
}
