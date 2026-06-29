import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useTransform } from 'framer-motion'
import {
  Quote, Star, ChevronLeft, ChevronRight, Play, Pause, BadgeCheck, GraduationCap,
} from 'lucide-react'
import { testimonials } from '../../data/testimonials'
import Avatar from '../ui/Avatar'
import SectionHeading from '../ui/SectionHeading'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const AUTOPLAY_MS = 6000
const EASE = [0.22, 1, 0.36, 1]

// Directional 3D enter/exit — cards rotate through depth as they swap.
const cardVariants = {
  enter: (dir) => ({ x: dir > 0 ? 340 : -340, rotateY: dir > 0 ? 22 : -22, scale: 0.86, opacity: 0 }),
  center: { x: 0, rotateY: 0, scale: 1, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -340 : 340, rotateY: dir > 0 ? -22 : 22, scale: 0.86, opacity: 0 }),
}

function Stars({ rating, animate }) {
  return (
    <motion.div
      className="flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
      initial={animate ? 'hidden' : false}
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } }}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: { opacity: 0, scale: 0, rotate: -45 },
            show: { opacity: 1, scale: 1, rotate: 0, transition: { type: 'spring', stiffness: 500, damping: 18 } },
          }}
        >
          <Star
            className={`h-4 w-4 ${
              i < rating ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700'
            }`}
            aria-hidden="true"
          />
        </motion.span>
      ))}
    </motion.div>
  )
}

export default function Testimonials() {
  const [[index, direction], setState] = useState([0, 0])
  const [paused, setPaused] = useState(false)
  const reduced = usePrefersReducedMotion()
  const count = testimonials.length
  const containerRef = useRef(null)

  // Drag tracking — tilt + fade the card as it's dragged for tactile feedback.
  const dragX = useMotionValue(0)
  const dragRotate = useTransform(dragX, [-200, 0, 200], [8, 0, -8])
  const dragOpacity = useTransform(dragX, [-260, 0, 260], [0.4, 1, 0.4])

  const paginate = useCallback(
    (dir) => setState(([i]) => [(i + dir + count) % count, dir]),
    [count],
  )
  const jumpTo = (i) => setState(([cur]) => [i, i > cur ? 1 : -1])

  // Autoplay — paused on hover/focus/drag or under reduced motion.
  useEffect(() => {
    if (paused || reduced) return
    const t = setTimeout(() => paginate(1), AUTOPLAY_MS)
    return () => clearTimeout(t)
  }, [index, paused, reduced, paginate])

  // Keyboard arrows when the carousel region is focused.
  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); paginate(-1) }
    if (e.key === 'ArrowRight') { e.preventDefault(); paginate(1) }
  }

  const onDragEnd = (_e, info) => {
    const { offset, velocity } = info
    if (offset.x < -90 || velocity.x < -500) paginate(1)
    else if (offset.x > 90 || velocity.x > 500) paginate(-1)
    dragX.set(0)
  }

  const active = testimonials[index]

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="relative overflow-hidden py-20 sm:py-28">
      {/* Accent aura that fades to the active testimonial's color. A single
          keyed node (not AnimatePresence) so it can never accumulate. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE }}
          className={`h-[34rem] w-[34rem] rounded-full bg-gradient-to-br ${active.accent} opacity-20 blur-[120px] dark:opacity-25`}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Student stories"
          eyebrowTone="emerald"
          eyebrowIcon={BadgeCheck}
          id="testimonials-heading"
          title="Loved by students,"
          highlight="proven by offers"
          subtitle="Real results from students who turned preparation into placements. Drag, swipe, or use arrow keys to explore."
        />

        <div
          ref={containerRef}
          role="group"
          aria-roledescription="carousel"
          aria-label="Student testimonials"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          className="relative mx-auto mt-14 max-w-2xl rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-4 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950"
          style={{ perspective: 1400 }}
        >
          {/* Stacked depth cards behind the active one (hidden on phones,
              where there isn't room and they'd collide with content) */}
          <div aria-hidden="true" className="absolute inset-x-6 top-6 -z-0 hidden sm:block">
            <div className="glass mx-auto h-full rounded-3xl pb-2 pt-2 opacity-60 [transform:translateY(18px)_scale(0.92)] dark:opacity-40">
              <div className="h-44" />
            </div>
          </div>
          <div aria-hidden="true" className="absolute inset-x-12 top-3 -z-0 hidden sm:block">
            <div className="glass mx-auto rounded-3xl opacity-40 [transform:translateY(9px)_scale(0.96)] dark:opacity-25">
              <div className="h-48" />
            </div>
          </div>

          {/* Active, draggable card — relative so the container grows with the
              quote on narrow screens (no absolute overflow onto the controls). */}
          <div className="relative" aria-live="polite">
            <AnimatePresence initial={false} mode="wait" custom={direction}>
              <motion.figure
                key={index}
                custom={direction}
                variants={cardVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ x: { type: 'spring', stiffness: 280, damping: 30 }, opacity: { duration: 0.3 }, rotateY: { duration: 0.5, ease: EASE }, scale: { duration: 0.5, ease: EASE } }}
                drag={reduced ? false : 'x'}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={onDragEnd}
                style={{ x: dragX, rotate: dragRotate, opacity: dragOpacity, transformStyle: 'preserve-3d' }}
                className="glass relative w-full cursor-grab rounded-3xl p-6 shadow-2xl active:cursor-grabbing sm:p-10"
              >
                {/* Floating quote glyph */}
                <motion.div
                  initial={{ opacity: 0, y: -8, rotate: -12 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ delay: 0.1, type: 'spring', stiffness: 300, damping: 18 }}
                  className="absolute -top-5 left-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-plum-600 text-white shadow-lg shadow-brand-600/30"
                >
                  <Quote className="h-6 w-6" aria-hidden="true" />
                </motion.div>

                <div className="flex justify-end">
                  <Stars rating={active.rating} animate />
                </div>

                <motion.blockquote
                  initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ delay: 0.12, duration: 0.5, ease: EASE }}
                  className="mt-3 select-none text-lg font-medium leading-relaxed text-slate-700 sm:text-xl dark:text-slate-200"
                >
                  &ldquo;{active.quote}&rdquo;
                </motion.blockquote>

                <figcaption className="mt-7 flex flex-wrap items-center gap-4 border-t border-slate-200/70 pt-6 dark:border-slate-800">
                  <Avatar name={active.name} gradient={active.accent} size="lg" />
                  <div className="mr-auto">
                    <div className="font-bold text-slate-900 dark:text-white">{active.name}</div>
                    <div className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                      <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                      {active.role} · {active.college}
                    </div>
                  </div>
                  <motion.div
                    key={`pkg-${index}`}
                    initial={{ opacity: 0, scale: 0.8, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 320, damping: 20 }}
                    className="text-right"
                  >
                    <div className="text-xs font-semibold text-brand-600 dark:text-brand-400">
                      Placed at {active.company}
                    </div>
                    <div className="bg-gradient-to-r from-accent-600 to-emerald-500 bg-clip-text text-xl font-extrabold text-transparent dark:from-accent-400 dark:to-emerald-300">
                      {active.package}
                    </div>
                  </motion.div>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Controls: prev — autoplay ring — avatar selector — next */}
          <div className="mt-10 flex items-center justify-center gap-4 sm:gap-6">
            <NavButton dir="prev" onClick={() => paginate(-1)} />

            <AutoplayRing
              index={index}
              paused={paused || reduced}
              onToggle={() => setPaused((p) => !p)}
            />

            {/* Avatar selector (desktop) — too wide for phones */}
            <div className="hidden items-center gap-2 sm:flex">
              {testimonials.map((t, i) => {
                const isActive = i === index
                return (
                  <button
                    key={t.name}
                    onClick={() => jumpTo(i)}
                    aria-label={`Show testimonial from ${t.name}`}
                    aria-current={isActive ? 'true' : undefined}
                    className="relative rounded-full p-0.5 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-avatar-ring"
                        className="absolute inset-0 rounded-full ring-2 ring-brand-500 ring-offset-2 ring-offset-white dark:ring-offset-slate-950"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className={`block transition-opacity ${isActive ? 'opacity-100' : 'opacity-45 hover:opacity-80'}`}>
                      <Avatar name={t.name} gradient={t.accent} size="xs" />
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Compact dots (mobile) */}
            <div className="flex items-center gap-1.5 sm:hidden">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  onClick={() => jumpTo(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-current={i === index ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                    i === index ? 'w-5 bg-brand-600 dark:bg-brand-400' : 'w-2 bg-slate-300 dark:bg-slate-700'
                  }`}
                />
              ))}
            </div>

            <NavButton dir="next" onClick={() => paginate(1)} />
          </div>
        </div>
      </div>
    </section>
  )
}

function NavButton({ dir, onClick }) {
  const Icon = dir === 'prev' ? ChevronLeft : ChevronRight
  return (
    <motion.button
      onClick={onClick}
      aria-label={dir === 'prev' ? 'Previous testimonial' : 'Next testimonial'}
      whileHover={{ scale: 1.08, y: -2 }}
      whileTap={{ scale: 0.9 }}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-colors hover:border-brand-400 hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
    </motion.button>
  )
}

// Circular autoplay timer that sweeps each cycle; doubles as a play/pause button.
function AutoplayRing({ index, paused, onToggle }) {
  return (
    <button
      onClick={onToggle}
      aria-label={paused ? 'Resume autoplay' : 'Pause autoplay'}
      aria-pressed={!paused}
      className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-slate-600 transition-colors hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:text-slate-300"
    >
      <svg viewBox="0 0 44 44" className="absolute inset-0 h-full w-full -rotate-90">
        <circle cx="22" cy="22" r="20" fill="none" strokeWidth="2.5" className="stroke-slate-200 dark:stroke-slate-700" />
        {!paused && (
          <motion.circle
            key={index}
            cx="22" cy="22" r="20" fill="none" strokeWidth="2.5" strokeLinecap="round"
            className="stroke-brand-500"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
          />
        )}
      </svg>
      {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
    </button>
  )
}
