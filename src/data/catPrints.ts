// 卷首观察卡画布上的小照片。路径相对站点根，配合 vite base: './'。
export interface CatPrint {
  src: string
  aspect: number // 宽 / 高
  scale: number
}

export const catPrints: CatPrint[] = [
  { src: './cats/01.jpg', aspect: 960 / 640, scale: 0.92 },
  { src: './cats/07.jpg', aspect: 960 / 1153, scale: 0.78 },
  { src: './cats/04.jpg', aspect: 960 / 639, scale: 1 },
  { src: './cats/11.jpg', aspect: 960 / 644, scale: 0.86 },
  { src: './cats/03.jpg', aspect: 960 / 720, scale: 0.96 },
  { src: './cats/08.jpg', aspect: 960 / 1280, scale: 0.74 },
  { src: './cats/10.jpg', aspect: 960 / 646, scale: 1.04 },
  { src: './cats/06.jpg', aspect: 960 / 720, scale: 0.9 },
  { src: './cats/02.jpg', aspect: 960 / 1260, scale: 0.72 },
  { src: './cats/05.jpg', aspect: 960 / 597, scale: 0.98 },
  { src: './cats/12.jpg', aspect: 960 / 991, scale: 0.8 },
]

export const galleryPrints: CatPrint[] = catPrints
