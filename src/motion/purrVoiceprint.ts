// 声纹循环：沿用首页入口卡片同一套 Scenario Motion Loops 画法。
// draw(ctx, w, h, t, P) 是时间的纯函数；周期整除 12 秒，奶油底 + 宝蓝线。

import { LOOP, palette, type Palette } from './scenarioLoops'

export { LOOP, palette }
export type { Palette }

const TAU = Math.PI * 2

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))

const hexToRgb = (c: string): [number, number, number] => {
  let h = c.replace('#', '')
  if (h.length === 3) h = h.split('').map((x) => x + x).join('')
  const n = parseInt(h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

const rgba = (c: string, a = 1) => {
  const [r, g, b] = hexToRgb(c)
  return `rgba(${r},${g},${b},${a})`
}

const purrAt = (a: number, t: number, salt: number) => {
  const T1 = (TAU * t) / 4
  const T2 = (TAU * t) / 3
  const T3 = (TAU * t) / 2
  return (
    Math.sin(TAU * a * 2.2 + T1 + salt) * 0.46 +
    Math.sin(TAU * a * 5.4 - T2 + salt * 1.7) * 0.22 +
    Math.sin(TAU * a * 9.8 + T3 + salt * 0.6) * 0.1 +
    Math.sin(TAU * a * 1.1 - T1 * 0.5) * 0.12
  )
}

/** 呼噜声纹：几条起伏丝带沿中线流动。 */
export function drawPurrVoiceprint(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  P: Palette,
  live: boolean,
) {
  const u = h / 100
  const mid = h * 0.5
  const amp = live ? 1 : 0.62

  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  const step = Math.max(1.6, w / 200)
  for (let j = -3; j <= 3; j++) {
    const s = j / 3
    ctx.strokeStyle = rgba(P.fg, live ? 0.92 : 0.72)
    ctx.lineWidth = (live ? 1.7 : 1.35) * u
    ctx.beginPath()
    for (let x = 0; x <= w; x += step) {
      const a = x / Math.max(w, 1)
      const env = 0.3 + 0.7 * Math.pow(Math.sin(Math.PI * clamp(a)), 0.7)
      const y = mid + (purrAt(a, t, s) * env * amp * 0.48 + s * 0.1 * amp) * h
      if (x === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.stroke()
  }
}
