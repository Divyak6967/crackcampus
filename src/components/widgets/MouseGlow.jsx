import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

// A soft radial glow that lazily trails the cursor. Desktop + fine-pointer only,
// disabled under reduced-motion. Sits behind content (pointer-events: none).
export default function MouseGlow() {
  const isDesktop = useMediaQuery('(min-width: 1024px) and (pointer: fine)')
  const reduced = usePrefersReducedMotion()
  const enabled = isDesktop && !reduced

  const x = useMotionValue(-400)
  const y = useMotionValue(-400)
  const sx = useSpring(x, { stiffness: 80, damping: 20, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 80, damping: 20, mass: 0.6 })

  useEffect(() => {
    if (!enabled) return
    const onMove = (e) => {
      x.set(e.clientX - 300)
      y.set(e.clientY - 300)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-0 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,_rgba(99,102,241,0.10),_transparent_60%)] blur-2xl dark:bg-[radial-gradient(circle,_rgba(99,102,241,0.16),_transparent_60%)]"
    />
  )
}
