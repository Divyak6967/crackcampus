import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../../utils/motion'

// Scroll-triggered entrance powered by Framer Motion's whileInView.
// `variants` lets callers swap the direction (slideLeft, zoomIn, …);
// `delay` staggers grid items without a parent container.
export default function Reveal({
  children,
  variants = fadeUp,
  delay = 0,
  className = '',
  as = 'div',
  ...props
}) {
  const MotionTag = motion[as] || motion.div

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={{ delay }}
      {...props}
    >
      {children}
    </MotionTag>
  )
}
