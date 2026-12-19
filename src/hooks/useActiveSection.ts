import { useEffect, useState } from 'react'

// 用 IntersectionObserver 跟踪当前章节，仅更新高亮，不压入历史记录。
export function useActiveSection(ids: string[], rootMarginTop = 0): string {
  const [active, setActive] = useState<string>(ids[0] ?? '')

  useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((e): e is HTMLElement => !!e)
    if (!els.length) return

    const visible = new Map<string, number>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.set(e.target.id, e.intersectionRatio)
          else visible.delete(e.target.id)
        }
        let best = ''
        let bestRatio = -1
        for (const [id, ratio] of visible) {
          if (ratio > bestRatio) {
            best = id
            bestRatio = ratio
          }
        }
        if (best) setActive(best)
      },
      {
        rootMargin: `-${rootMarginTop}px 0px -55% 0px`,
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids, rootMarginTop])

  return active
}
