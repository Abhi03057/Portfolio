'use client'
import { useEffect, useState } from 'react'

type Props = {
  to: number
  decimals?: number
  suffix?: string
  /** begin counting once true (e.g. after the boot screen) */
  start: boolean
  duration?: number
}

/** counts 0 -> `to` with an ease-out; jumps straight to the end for reduced-motion users */
export default function Counter({ to, decimals = 0, suffix = '', start, duration = 900 }: Props) {
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!start) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(to)
      return
    }
    let raf = 0
    const t0 = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1)
      setVal(to * (1 - Math.pow(1 - p, 3)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [start, to, duration])

  return (
    <span aria-label={`${to.toFixed(decimals)}${suffix}`}>
      {val.toFixed(decimals)}
      {suffix}
    </span>
  )
}
