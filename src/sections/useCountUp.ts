import { useEffect, useState, type CSSProperties } from 'react'

/* A staggered entrance after the story's zoom lands: `i` is the order it arrives in (see .enter in pages.css). */
export const enter = (i: number): CSSProperties => ({ '--i': i }) as CSSProperties

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/*
 * Counts from 0 up to `target` once, after the story's zoom has landed. Eases out so it slows into the
 * final number. Reduced motion shows the number straight away.
 */
export function useCountUp(target: number, duration = 1600, delay = 520) {
  const [value, setValue] = useState(() => (reducedMotion() ? target : 0))
  useEffect(() => {
    if (reducedMotion()) return
    let frame = 0
    let start = 0
    const timer = window.setTimeout(() => {
      const step = (now: number) => {
        if (!start) start = now
        const t = Math.min(1, (now - start) / duration)
        setValue(target * (1 - Math.pow(1 - t, 3)))
        if (t < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    }, delay)
    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [target, duration, delay])
  return value
}
