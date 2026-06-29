import { motion, useScroll, useSpring } from 'framer-motion'

// Thin reading-progress bar pinned to the very top of the viewport.
export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-gradient-to-r from-brand-500 via-plum-500 to-accent-500"
    />
  )
}
