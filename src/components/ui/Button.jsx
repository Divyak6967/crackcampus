import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

// Reusable button. Renders an <a> when `href` is provided, otherwise a <button>.
// Adds a click ripple, hover lift, and gradient/glow styling per variant.
const variants = {
  primary:
    'text-white bg-gradient-to-r from-brand-600 to-plum-600 shadow-lg shadow-brand-600/30 hover:shadow-xl hover:shadow-brand-500/40',
  accent:
    'text-white bg-gradient-to-r from-accent-500 to-accent-600 shadow-lg shadow-accent-500/30 hover:shadow-xl hover:shadow-accent-400/40',
  secondary:
    'text-slate-700 border border-slate-300 bg-white/60 backdrop-blur hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:bg-white/5 dark:text-slate-200 dark:hover:border-brand-400 dark:hover:text-brand-300',
  ghost:
    'text-slate-600 hover:text-brand-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-brand-300 dark:hover:bg-white/5',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  ...props
}) {
  const [ripples, setRipples] = useState([])

  const spawnRipple = (e) => {
    const target = e.currentTarget
    const rect = target.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)
    const id = `${rect.left}-${e.clientX}-${e.clientY}-${ripples.length}`
    const ripple = {
      id,
      size,
      x: e.clientX - rect.left - size / 2,
      y: e.clientY - rect.top - size / 2,
    }
    setRipples((prev) => [...prev, ripple])
    // Clean up after the animation so the DOM doesn't grow unbounded.
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id))
    }, 650)
  }

  const handleClick = (e) => {
    spawnRipple(e)
    props.onClick?.(e)
  }

  const classes = cn(
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl font-semibold transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950',
    variants[variant],
    sizes[size],
    className,
  )

  const rippleNodes = ripples.map((r) => (
    <span
      key={r.id}
      className="pointer-events-none absolute animate-[pulse-ring_0.6s_ease-out] rounded-full bg-white/40"
      style={{ width: r.size, height: r.size, left: r.x, top: r.y }}
      aria-hidden="true"
    />
  ))

  const Comp = href ? motion.a : motion.button
  const linkProps = href ? { href } : { type: props.type || 'button' }

  return (
    <Comp
      {...linkProps}
      className={classes}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      {...props}
      onClick={handleClick}
    >
      {rippleNodes}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </Comp>
  )
}
