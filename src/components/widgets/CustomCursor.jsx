import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

// Two-part custom cursor (a precise dot + a lagging ring that grows over
// interactive elements). Desktop + fine-pointer only and reduced-motion aware;
// native cursor is hidden via the body.cursor-ready class only while active.
export default function CustomCursor() {
  const isDesktop = useMediaQuery('(min-width: 1024px) and (pointer: fine)')
  const reduced = usePrefersReducedMotion()
  const enabled = isDesktop && !reduced

  const [hovering, setHovering] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 350, damping: 28 })
  const ringY = useSpring(y, { stiffness: 350, damping: 28 })

  useEffect(() => {
    if (!enabled) return
    document.body.classList.add('cursor-ready')

    const onMove = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const interactive = e.target.closest('a, button, [role="button"], input, textarea, select')
      setHovering(Boolean(interactive))
    }
    window.addEventListener('mousemove', onMove)

    return () => {
      document.body.classList.remove('cursor-ready')
      window.removeEventListener('mousemove', onMove)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <>
      {/* Precise dot */}
      <motion.div
        aria-hidden="true"
        style={{ x, y }}
        className="pointer-events-none fixed left-0 top-0 z-[80] -ml-1 -mt-1 h-2 w-2 rounded-full bg-brand-600 mix-blend-difference dark:bg-white"
      />
      {/* Lagging ring */}
      <motion.div
        aria-hidden="true"
        style={{ x: ringX, y: ringY }}
        animate={{ scale: hovering ? 1.8 : 1, opacity: hovering ? 0.9 : 0.5 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="pointer-events-none fixed left-0 top-0 z-[80] -ml-4 -mt-4 h-8 w-8 rounded-full border-2 border-brand-500"
      />
    </>
  )
}
