// Scenario Motion Loops（https://www.scenario.com/explorations/motion-loops/）
// Flow Lines、Dot Ripple、Isometric Cubes。只保留奶油和宝蓝。
// 周期都能被 12 秒整除，首尾相接。

export const LOOP = 12

const TAU = Math.PI * 2

export type Palette = { bg: string; fg: string }

export const palette: Palette = {
  bg: '#faf1d6',
  fg: '#27387f',
}

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number, P: Palette) => void

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const lerp = (a: number, b: number, k: number) => a + (b - a) * k
const fract = (x: number) => x - Math.floor(x)
const mod = (x: number, m: number) => ((x % m) + m) % m
const smoothstep = (a: number, b: number, x: number) => {
  const k = clamp((x - a) / (b - a))
  return k * k * (3 - 2 * k)
}
const easeInCubic = (k: number) => k * k * k
const easeInOutCubic = (k: number) =>
  k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2

const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123
  return s - Math.floor(s)
}
const rand = (i: number, salt = 0) => hash(i * 12.9898 + salt * 78.233 + 0.5)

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

const mixColor = (c1: string, c2: string, k: number) => {
  const a = hexToRgb(c1)
  const b = hexToRgb(c2)
  const m = a.map((v, i) => Math.round(lerp(v, b[i], k)))
  return `rgb(${m[0]},${m[1]},${m[2]})`
}

const circle = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number) => {
  ctx.beginPath()
  ctx.arc(x, y, Math.max(0, r), 0, TAU)
}

const dot = (path: Path2D, x: number, y: number, r: number) => {
  path.moveTo(x + r, y)
  path.arc(x, y, r, 0, TAU)
}

/** Flow Lines：一条丝带状的曲线场，沿画面缓缓起伏。 */
const flowLines: Draw = (ctx, w, h, t, P) => {
  const u = h / 100
  const m = 8
  const step = Math.max(2, w / 160)
  const T1 = (TAU * t) / 12
  const T2 = (TAU * t) / 6
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.lineWidth = 0.5 * u
  const xs: number[] = []
  for (let x = -step * 2; x <= w + step * 2; x += step) xs.push(x)
  const C: number[] = []
  const HW: number[] = []
  for (const x of xs) {
    const a = x / w
    C.push(h * (0.5 + 0.2 * Math.sin(TAU * a * 0.9 + T1 + 0.6) + 0.07 * Math.sin(TAU * a * 1.9 - T2 + 1.1)))
    HW.push(h * (0.23 + 0.13 * Math.sin(TAU * a * 1.15 - T1 + 2.0)))
  }
  for (let j = -m; j <= m; j++) {
    const s = j / m
    const sheen = 0.5 + 0.5 * Math.cos(Math.PI * s * 0.9 + 1.2 * Math.sin(T1))
    ctx.strokeStyle = rgba(P.fg, lerp(0.55, 1, sheen * sheen))
    ctx.beginPath()
    for (let q = 0; q < xs.length; q++) {
      const y = C[q] + s * HW[q] * (1 - 0.1 * s * s)
      if (q) ctx.lineTo(xs[q], y)
      else ctx.moveTo(xs[q], y)
    }
    ctx.stroke()
  }
}

/** Dot Ripple：点阵被一圈圈涟漪推开。落点也用宝蓝，不用强调色。 */
const dotRipple: Draw = (ctx, w, h, t, P) => {
  const u = h / 100
  const p = 6 * u
  const r0 = 0.95 * u
  const drops: { s: number; x: number; y: number }[] = []
  for (let i = 0; i < 8; i++) {
    drops.push({
      s: i * 1.5 + rand(i, 9) * 0.3,
      x: lerp(0.1, 0.9, fract(0.15 + i * 0.382 + rand(i, 7) * 0.12)) * w,
      y: lerp(0.2, 0.8, rand(i, 8)) * h,
    })
  }
  const c = 20 * u
  const lamW = 17 * u
  const bw = 10 * u
  const live = drops.map((d) => ({ ...d, age: mod(t - d.s, 12) })).filter((d) => d.age < 7)
  const path = new Path2D()
  const cols = Math.ceil(w / p) + 1
  const rows = Math.ceil(h / p) + 1
  const ox = (w - (cols - 1) * p) / 2
  const oy = (h - (rows - 1) * p) / 2
  for (let j = -1; j <= rows; j++) {
    for (let i = -1; i <= cols; i++) {
      const x = ox + i * p
      const y = oy + j * p
      let dx = 0
      let dy = 0
      let grow = 0
      for (const d of live) {
        const vx = x - d.x
        const vy = y - d.y
        const dist = Math.hypot(vx, vy) + 1e-6
        const xr = dist - c * d.age
        if (xr > bw * 2.5 || xr < -bw * 3) continue
        const env =
          Math.exp(-(xr * xr) / (bw * bw)) *
          Math.exp(-d.age / 2.2) *
          smoothstep(0, 0.3, d.age) *
          smoothstep(0, 1.6 * p, dist) /
          (1 + dist / (60 * u))
        const ph = (TAU * xr) / lamW
        dx += (vx / dist) * Math.sin(ph) * env * 5 * u
        dy += (vy / dist) * Math.sin(ph) * env * 5 * u
        grow += Math.cos(ph) * env
      }
      const r = r0 * (1 + 2.1 * grow)
      if (r > 0.2 * u) dot(path, x + dx, y + dy, r)
    }
  }
  ctx.fillStyle = P.fg
  ctx.fill(path)
  for (const d of drops) {
    const k = mod(t - (d.s - 0.45), 12)
    if (k > 1.05) continue
    const r =
      k < 0.45
        ? lerp(4.8, 1.8, easeInCubic(k / 0.45))
        : lerp(1.8, 0, easeInOutCubic((k - 0.45) / 0.6))
    ctx.fillStyle = P.fg
    circle(ctx, d.x, d.y, r * u)
    ctx.fill()
  }
}

/** Isometric Cubes：等距方块按波浪起伏。顶面奶油，侧面是宝蓝的深浅。 */
const isometricCubes: Draw = (ctx, w, h, t, P) => {
  const u = h / 100
  const s = 9 * u
  const q = s * Math.tan(Math.PI / 6)
  const cTop = P.bg
  const cLeft = mixColor(P.bg, P.fg, 0.12)
  const cRight = mixColor(P.bg, P.fg, 0.28)
  const edge = rgba(P.fg, 0.55)
  const rows = Math.ceil(h / (3 * q)) + 3
  const cols = Math.ceil(w / (2 * s)) + 2
  const face = (pts: [number, number][], fill: string) => {
    ctx.beginPath()
    pts.forEach(([a, b], n) => (n ? ctx.lineTo(a, b) : ctx.moveTo(a, b)))
    ctx.closePath()
    ctx.fillStyle = fill
    ctx.fill()
    ctx.strokeStyle = edge
    ctx.lineWidth = 0.16 * u
    ctx.stroke()
  }
  for (let j = -2; j < rows; j++) {
    for (let i = -1; i < cols; i++) {
      const x = i * 2 * s + (mod(j, 2) ? s : 0)
      const y0 = j * 3 * q
      const k = 0.5 + 0.5 * Math.sin(TAU * (t / 4) - (x / w) * 5 - (y0 / h) * 3)
      const y = y0 - easeInOutCubic(k) * 1.5 * q
      const drop = y0 - y + 2 * q
      face(
        [
          [x - s, y - q],
          [x, y],
          [x, y + 2 * q + drop],
          [x - s, y + q + drop],
        ],
        cLeft,
      )
      face(
        [
          [x + s, y - q],
          [x, y],
          [x, y + 2 * q + drop],
          [x + s, y + q + drop],
        ],
        cRight,
      )
      face(
        [
          [x, y - 2 * q],
          [x + s, y - q],
          [x, y],
          [x - s, y - q],
        ],
        cTop,
      )
    }
  }
}

export const cardLoops: Record<string, Draw> = {
  history: flowLines,
  archive: dotRipple,
  experiment: isometricCubes,
}
