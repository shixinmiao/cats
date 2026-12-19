import { useEffect, useRef, useState } from 'react'

// 元素进入视口（达到阈值）时置为 true；once=true 时只触发一次。
export function useInView<T extends HTMLElement = HTMLDivElement>(
  options: { threshold?: number; once?: boolean; onEnter?: () => void } = {},
) {
  const { threshold = 0.5, once = true, onEnter } = options
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  const firedRef = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
          setInView(true)
          if (!firedRef.current) {
            firedRef.current = true
            onEnter?.()
          }
          if (once) io.unobserve(el)
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold: [0, threshold, 1] },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold, once, onEnter])

  return { ref, inView }
}
