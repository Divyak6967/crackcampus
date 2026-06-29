import { useEffect, useState } from 'react'

/**
 * Tracks scroll direction so the navbar can hide on scroll-down and
 * show on scroll-up. Also reports whether the page has been scrolled
 * past a small threshold (used to add a backdrop/shadow to the navbar).
 */
export function useScrollDirection() {
  const [direction, setDirection] = useState('up')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false

    const update = () => {
      const currentY = window.scrollY
      setScrolled(currentY > 12)

      // Ignore tiny jitters and the bounce region at the very top.
      if (Math.abs(currentY - lastY) > 6 && currentY > 80) {
        setDirection(currentY > lastY ? 'down' : 'up')
      } else if (currentY <= 80) {
        setDirection('up')
      }

      lastY = currentY
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update)
        ticking = true
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return { direction, scrolled }
}
