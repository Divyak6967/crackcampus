import { useEffect, useRef, useState } from 'react'

/**
 * Animates a number from 0 to `end` once `active` becomes true.
 * Uses requestAnimationFrame with an ease-out curve for a smooth ramp.
 *
 * @param {number} end - target value
 * @param {boolean} active - start counting when true (e.g. on scroll-in)
 * @param {number} duration - animation length in ms
 */
export function useCountUp(end, active, duration = 2000) {
  const [value, setValue] = useState(0)
  const frameRef = useRef(null)
  const startedRef = useRef(false)

  useEffect(() => {
    if (!active || startedRef.current) return
    startedRef.current = true

    let startTime = null

    const tick = (timestamp) => {
      if (startTime === null) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.floor(eased * end))

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick)
      } else {
        setValue(end)
      }
    }

    frameRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameRef.current)
  }, [active, end, duration])

  return value
}
