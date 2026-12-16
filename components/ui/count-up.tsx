'use client'

import { useEffect, useRef, useState } from 'react'

type CountUpProps = {
  target: number
  prefix?: string
  suffix?: string
  durationMs?: number
}

export function CountUp({ target, prefix = '', suffix = '', durationMs = 900 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const decimals = Number.isInteger(target) ? 0 : 1
  const [value, setValue] = useState(0)
  const startedRef = useRef(false)

  useEffect(() => {
    const node = ref.current
    if (!node || startedRef.current) return

    if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      startedRef.current = true
      setValue(target)
      return
    }

    let raf = 0
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || startedRef.current) return
        startedRef.current = true
        observer.disconnect()

        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / durationMs)
          const eased = 1 - Math.pow(1 - progress, 3)
          const raw = target * eased
          const rounded = decimals > 0 ? Math.round(raw * 10) / 10 : Math.round(raw)
          setValue(rounded)
          if (progress < 1) {
            raf = requestAnimationFrame(tick)
          } else {
            setValue(target)
          }
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )

    observer.observe(node)
    return () => {
      observer.disconnect()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [decimals, durationMs, target])

  const formatted = decimals > 0 ? value.toFixed(decimals) : String(value)

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}
