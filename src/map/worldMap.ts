import {
  geoGraticule,
  geoNaturalEarth1,
  geoPath,
  type GeoPermissibleObjects,
} from 'd3-geo'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import landAtlas from 'world-atlas/land-50m.json'
import { copy } from '../copy'
import type { Bi } from '../data/types'

// Natural Earth 陆地轮廓，投影到 1000 × 620 的纸面。
export const SHEET_W = 1000
export const SHEET_H = 620

const topology = landAtlas as Topology
const LAND = feature(topology, topology.objects.land as GeometryCollection)

// 站点从西欧跨到陕西。只框这一带，地图不必画出完整世界。
const STORY_FRAME = {
  type: 'MultiPoint' as const,
  coordinates: [
    [-6, 20],
    [120, 20],
    [-6, 58],
    [120, 58],
  ],
}

export const projection = geoNaturalEarth1().fitExtent(
  [
    [64, 52],
    [936, 548],
  ],
  STORY_FRAME,
)

const GRATICULE = geoGraticule().step([30, 30])()

function pathFor(ctx: CanvasRenderingContext2D) {
  return geoPath(projection, ctx)
}

export type Kind = 'find' | 'infer' | 'area' | 'scene'

export type Mark = {
  id: string
  lon: number
  lat: number
  x: number
  y: number
  kind: Kind
  label: Bi
  side?: 'left'
  nudge?: 'up' | 'down'
}

function place(
  id: string,
  lon: number,
  lat: number,
  kind: Kind,
  label: Bi,
  extra: Pick<Mark, 'side' | 'nudge'> = {},
): Mark {
  const point = projection([lon, lat])
  return {
    id,
    lon,
    lat,
    x: point?.[0] ?? 0,
    y: point?.[1] ?? 0,
    kind,
    label,
    ...extra,
  }
}

export const MARKS: Mark[] = [
  place('cyprus', 32.83, 34.72, 'find', copy.maps.cyprusPlace, { nudge: 'up' }),
  place('egypt', 31.24, 30.04, 'find', copy.maps.egyptPlace, { nudge: 'down' }),
  place('mediterranean', 18.0, 35.2, 'infer', copy.maps.medPin, { side: 'left' }),
  place('medieval', 10.0, 48.5, 'area', copy.maps.europePlace, { nudge: 'up' }),
  place('eurasia', 108.94, 34.34, 'find', copy.maps.shaanxi, { side: 'left' }),
]

// 北非至欧洲南部：只标推测扩散，不把五站连成一次旅行。
const DISPERSAL: GeoPermissibleObjects = {
  type: 'LineString',
  coordinates: [
    [10.2, 33.8],
    [12.4, 36.6],
    [14.3, 40.8],
  ],
}

const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
const INK = 'rgba(39, 56, 127, 0.62)'
const WASH = 'rgba(39, 56, 127, 0.22)'
const DOT = 2.4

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

function drawLand(ctx: CanvasRenderingContext2D, paint: () => void) {
  ctx.save()
  ctx.beginPath()
  pathFor(ctx)(LAND)
  paint()
  ctx.restore()
}

export function paintTerrain(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, w, h)

  const mask = document.createElement('canvas')
  mask.width = w
  mask.height = h
  const mctx = mask.getContext('2d')
  if (!mctx) return
  mctx.setTransform(w / SHEET_W, 0, 0, h / SHEET_H, 0, 0)
  mctx.fillStyle = '#fff'
  drawLand(mctx, () => mctx.fill())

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

  ctx.save()
  ctx.setTransform(w / SHEET_W, 0, 0, h / SHEET_H, 0, 0)
  ctx.fillStyle = 'rgba(39, 56, 127, 0.06)'
  drawLand(ctx, () => ctx.fill())
  ctx.restore()

  ctx.fillStyle = WASH
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      const e = at(i, j)
      if (e <= 0) continue
      const coast =
        at(i + 1, j) <= 0 || at(i - 1, j) <= 0 || at(i, j + 1) <= 0 || at(i, j - 1) <= 0
      const t = (B4[(j & 3) * 4 + (i & 3)] + 0.5) / 16
      const lifted = Math.max(0, (e - 0.32) / 0.68)
      const grain = lifted * lifted * 0.68
      if (coast || grain > t) ctx.fillRect(i * cell, j * cell, DOT, DOT)
    }
  }

  ctx.save()
  ctx.setTransform(w / SHEET_W, 0, 0, h / SHEET_H, 0, 0)
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'

  ctx.strokeStyle = 'rgba(39, 56, 127, 0.1)'
  ctx.lineWidth = 0.7
  ctx.beginPath()
  pathFor(ctx)(GRATICULE)
  ctx.stroke()

  ctx.strokeStyle = INK
  ctx.lineWidth = 0.9
  drawLand(ctx, () => ctx.stroke())

  ctx.strokeStyle = 'rgba(39, 56, 127, 0.62)'
  ctx.lineWidth = 2.2
  ctx.setLineDash([6, 5])
  ctx.beginPath()
  pathFor(ctx)(DISPERSAL)
  ctx.stroke()
  ctx.restore()
}

export function paintChrome(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  title: string,
) {
  const sx = w / SHEET_W
  const sy = h / SHEET_H
  ctx.fillStyle = 'rgba(39, 56, 127, 0.42)'
  ctx.font = '700 20px Alexandria, "Microsoft YaHei", sans-serif'
  ctx.fillText(title, 28 * sx, 600 * sy)
}
