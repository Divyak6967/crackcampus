import { useEffect, useRef, useState } from 'react'

/**
 * Returns a ref and a boolean that flips to true the first time the
 * element scrolls into view. Used for scroll-triggered reveal
 * animations and to kick off count-up counters.
 *
 * @param {Object} options
 * @param {number} options.threshold - visibility ratio to trigger (0-1)
 * @param {string} options.rootMargin - margin around the root
 * @param {boolean} options.once - stop observing after first intersection
 */
export function useIntersectionObserver({
  threshold = 0.15,
  rootMargin = '0px 0px -10% 0px',
  once = true,
} = {}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    // Graceful fallback for very old browsers: reveal immediately.
    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (once) observer.unobserve(entry.target)
        } else if (!once) {
          setIsVisible(false)
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return [ref, isVisible]
}
