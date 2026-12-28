import { copy } from '../copy'
import { catDefinition } from '../data/catAvatar'
import type { Bi } from '../data/types'
import type { QuizResult } from '../data/quiz'
import { ui } from '../i18n/ui'
import { pick, type Lang } from '../i18n/text'

const W = 1080
const H = 1440
const PAD = 80

function wrap(ctx: CanvasRenderingContext2D, text: string, max: number): string[] {
  const lines: string[] = []
  let line = ''
  const pieces = text.split(/(\s+)/).flatMap((part) => {
    if (part === '') return []
    if (/^\s+$/.test(part) || !/[^\u0000-\u00ff]/.test(part)) return [part]
    return [...part]
  })
  for (const piece of pieces) {
    const next = line + piece
    if (line.trim() && ctx.measureText(next).width > max) {
      lines.push(line.trimEnd())
      line = piece.trimStart()
    } else {
      line = next
    }
  }
  if (line.trim()) lines.push(line.trimEnd())
  return lines
}

function drawLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  max: number,
  font: string,
  color: string,
  step: number,
): number {
  ctx.font = font
  ctx.fillStyle = color
  let yy = y
  for (const line of wrap(ctx, text, max)) {
    ctx.fillText(line, x, yy)
    yy += step
  }
  return yy
}

function drawBi(
  ctx: CanvasRenderingContext2D,
  text: Bi,
  x: number,
  y: number,
  max: number,
  zhFont: string,
  enFont: string,
  zhStep: number,
  enStep: number,
  lang: Lang,
): number {
  const value = pick(text, lang)
  if (lang === 'en') return drawLines(ctx, value, x, y, max, enFont, '#27387f', enStep)
  return drawLines(ctx, value, x, y, max, zhFont, '#27387f', zhStep)
}

function drawCat(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  const path = new Path2D(catDefinition.body.path)
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(s, s)
  ctx.translate(-53, -48)
  ctx.fillStyle = '#27387f'
  ctx.fill(path)
  ctx.restore()
}

function drawVariant(ctx: CanvasRenderingContext2D, result: QuizResult) {
  const v = result.level.variant
  const cx = W / 2
  const cy = 560
  if (v === 'ears') {
    ctx.save()
    ctx.beginPath()
    ctx.rect(cx - 150, cy - 10, 300, 180)
    ctx.clip()
    drawCat(ctx, cx, cy - 70, 4.2)
    ctx.restore()
    ctx.strokeStyle = '#27387f'
    ctx.lineWidth = 4
    ctx.strokeRect(cx - 150, cy - 10, 300, 180)
  } else if (v === 'paw') {
    ctx.strokeStyle = '#27387f'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(cx - 160, cy + 70)
    ctx.lineTo(cx + 160, cy + 70)
    ctx.stroke()
    ctx.save()
    ctx.beginPath()
    ctx.rect(cx - 40, cy - 20, 120, 100)
    ctx.clip()
    drawCat(ctx, cx + 40, cy + 10, 3.2)
    ctx.restore()
  } else if (v === 'chair') {
    ctx.strokeStyle = '#27387f'
    ctx.lineWidth = 4
    ctx.strokeRect(cx - 70, cy + 40, 140, 90)
    drawCat(ctx, cx, cy - 20, 3.6)
  } else if (v === 'spoon') {
    drawCat(ctx, cx - 40, cy - 10, 3.4)
    ctx.strokeStyle = '#e7bd42'
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.ellipse(cx + 90, cy + 50, 22, 16, 0, 0, Math.PI * 2)
    ctx.moveTo(cx + 108, cy + 58)
    ctx.lineTo(cx + 150, cy + 100)
    ctx.stroke()
  } else {
    drawCat(ctx, cx, cy - 20, 3.6)
    ctx.beginPath()
    ctx.arc(cx + 120, cy + 80, 46, 0, Math.PI * 2)
    ctx.fillStyle = '#e7bd42'
    ctx.fill()
    ctx.fillStyle = '#27387f'
    ctx.font = '700 28px "Microsoft YaHei", "PingFang SC", sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(copy.stamp, cx + 120, cy + 90)
  }
}

export async function renderObservationPng(result: QuizResult, lang: Lang): Promise<Blob> {
  await document.fonts.ready
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('canvas')

  ctx.fillStyle = '#fffbf0'
  ctx.fillRect(0, 0, W, H)
  ctx.strokeStyle = 'rgba(39, 56, 127, 0.18)'
  ctx.lineWidth = 2
  ctx.strokeRect(PAD - 24, PAD - 24, W - (PAD - 24) * 2, H - (PAD - 24) * 2)

  ctx.fillStyle = '#e7bd42'
  ctx.font = '700 28px Alexandria, "Microsoft YaHei", "PingFang SC", sans-serif'
  ctx.textAlign = 'left'
  ctx.fillText(copy.brand, PAD, PAD + 20)

  let y = drawBi(
    ctx,
    ui.observationRecord,
    PAD + 110,
    PAD + 20,
    W - PAD * 2 - 110,
    '400 26px "Microsoft YaHei", "PingFang SC", sans-serif',
    '400 24px Alexandria, "Segoe UI", sans-serif',
    30,
    32,
    lang,
  )

  y = Math.max(y + 36, 220)
  y = drawBi(
    ctx,
    {
      zh: ui.levelLabel.zh.replace('{level}', result.level.id.replace('l', '')),
      en: ui.levelLabel.en.replace('{level}', result.level.id.replace('l', '')),
    },
    PAD,
    y,
    W - PAD * 2,
    '400 24px "Microsoft YaHei", "PingFang SC", sans-serif',
    '400 22px Alexandria, "Segoe UI", sans-serif',
    28,
    28,
    lang,
  )
  y += 12
  y = drawBi(
    ctx,
    result.level.name,
    PAD,
    y,
    W - PAD * 2,
    '800 64px "Microsoft YaHei", "PingFang SC", sans-serif',
    '700 48px Alexandria, "Segoe UI", sans-serif',
    76,
    58,
    lang,
  )

  ctx.fillStyle = '#27387f'
  ctx.font = '700 40px Alexandria, "Microsoft YaHei", "PingFang SC", sans-serif'
  const indexLabel = `${result.index}/100`
  const indexW = ctx.measureText(indexLabel).width
  ctx.fillText(indexLabel, PAD, y + 8)
  drawBi(
    ctx,
    ui.indexLabel,
    PAD + indexW + 18,
    y + 4,
    W - PAD * 2 - indexW - 18,
    '400 26px "Microsoft YaHei", "PingFang SC", sans-serif',
    '400 24px Alexandria, "Segoe UI", sans-serif',
    28,
    30,
    lang,
  )

  drawVariant(ctx, result)

  y = 900
  y = drawBi(
    ctx,
    ui.evidenceLabel,
    PAD,
    y,
    W - PAD * 2,
    '700 26px "Microsoft YaHei", "PingFang SC", sans-serif',
    '600 24px Alexandria, "Segoe UI", sans-serif',
    32,
    30,
    lang,
  )
  y += 8
  y = drawBi(
    ctx,
    result.evidence,
    PAD,
    y,
    W - PAD * 2,
    '400 30px "Microsoft YaHei", "PingFang SC", sans-serif',
    '400 26px Alexandria, "Segoe UI", sans-serif',
    42,
    36,
    lang,
  )
  y += 16
  drawBi(
    ctx,
    result.level.body,
    PAD,
    y,
    W - PAD * 2,
    '400 26px "Microsoft YaHei", "PingFang SC", sans-serif',
    '400 24px Alexandria, "Segoe UI", sans-serif',
    36,
    34,
    lang,
  )

  drawBi(
    ctx,
    ui.recorder,
    PAD,
    H - PAD - 78,
    W - PAD * 2,
    '600 26px "Microsoft YaHei", "PingFang SC", sans-serif',
    '600 24px Alexandria, "Segoe UI", sans-serif',
    32,
    30,
    lang,
  )
  drawBi(
    ctx,
    ui.amusement,
    PAD,
    H - PAD - 8,
    W - PAD * 2,
    '400 20px "Microsoft YaHei", "PingFang SC", sans-serif',
    '400 18px Alexandria, "Segoe UI", sans-serif',
    24,
    24,
    lang,
  )

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'))
  if (!blob) throw new Error('png')
  return blob
}

export function shareLink(): string {
  return `${location.origin}${location.pathname}#experiment`
}
