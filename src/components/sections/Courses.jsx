import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'
import {
  Binary, MonitorSmartphone, Server, Atom, Calculator, Network,
  Database, Coffee, FileCode2, ClipboardCheck,
  Clock, Users, Star, ArrowRight, GraduationCap, Layers,
  CheckCircle2, X, BookOpen, Award, Code2, FileCheck,
} from 'lucide-react'
import { courses, courseCategories } from '../../data/courses'
import SectionHeading from '../ui/SectionHeading'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const iconMap = {
  Binary, MonitorSmartphone, Server, Atom, Calculator, Network,
  Database, Coffee, FileCode2, ClipboardCheck,
}

const difficultyText = {
  Beginner: 'text-emerald-600 dark:text-emerald-400',
  Intermediate: 'text-amber-600 dark:text-amber-400',
  Advanced: 'text-rose-600 dark:text-rose-400',
}
const badgeTone = { Bestseller: 'accent', Popular: 'brand', New: 'plum' }
const EASE = [0.22, 1, 0.36, 1]
const CARD_WIDTH = 'w-full max-w-sm sm:w-[21rem]'

function CourseSkeleton() {
  return (
    <li className={CARD_WIDTH}>
      <div className="animate-pulse rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="flex items-start justify-between">
          <div className="h-14 w-14 rounded-2xl bg-slate-200 dark:bg-slate-800" />
          <div className="h-6 w-14 rounded-full bg-slate-200 dark:bg-slate-800" />
        </div>
        <div className="mt-5 h-3 w-24 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="mt-3 h-6 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="mt-3 space-y-2">
          <div className="h-3 w-full rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-3 w-5/6 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
        <div className="mt-6 h-10 w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
      </div>
    </li>
  )
}

function CourseCard({ course, position, onSelect }) {
  const Icon = iconMap[course.icon] || GraduationCap
  const reduced = usePrefersReducedMotion()
  const ref = useRef(null)

  const nx = useMotionValue(0.5)
  const ny = useMotionValue(0.5)
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const spring = { stiffness: 150, damping: 16, mass: 0.4 }
  const rotateX = useSpring(useTransform(ny, [0, 1], [6, -6]), spring)
  const rotateY = useSpring(useTransform(nx, [0, 1], [-6, 6]), spring)
  const iconX = useSpring(useTransform(nx, [0, 1], [7, -7]), spring)
  const iconY = useSpring(useTransform(ny, [0, 1], [7, -7]), spring)
  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${px}px ${py}px, rgba(162,148,249,0.16), transparent 65%)`

  const onMove = (e) => {
    if (reduced) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    px.set(e.clientX - rect.left)
    py.set(e.clientY - rect.top)
    nx.set((e.clientX - rect.left) / rect.width)
    ny.set((e.clientY - rect.top) / rect.height)
  }
  const onLeave = () => {
    nx.set(0.5)
    ny.set(0.5)
  }

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 26, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: EASE, delay: Math.min(position, 6) * 0.05 }}
      className={`group/card flex [perspective:1200px] ${CARD_WIDTH}`}
    >
      <motion.article
        ref={ref}
        role="button"
        tabIndex={0}
        aria-label={`View details for ${course.title}`}
        onClick={() => onSelect(course)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onSelect(course)
          }
        }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={reduced ? undefined : { rotateX, rotateY }}
        className="relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-300 will-change-transform hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:border-slate-800 dark:bg-slate-900/70 dark:focus-visible:ring-offset-slate-950"
      >
        <div aria-hidden="true" className="aurora-ring pointer-events-none absolute -inset-px z-30 rounded-3xl opacity-0 transition-opacity duration-500 group-hover/card:opacity-100" />
        {!reduced && (
          <motion.div aria-hidden="true" style={{ background: spotlight }} className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />
        )}
        <div aria-hidden="true" className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br ${course.gradient} opacity-[0.12] blur-2xl transition-opacity duration-500 group-hover/card:opacity-30`} />

        <div className="relative flex items-start justify-between">
          <motion.div
            style={reduced ? undefined : { x: iconX, y: iconY }}
            className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${course.gradient} text-white shadow-lg transition-transform duration-300 group-hover/card:scale-110 group-hover/card:-rotate-6`}
          >
            <Icon className="h-7 w-7" aria-hidden="true" />
          </motion.div>
          <div className="flex flex-col items-end gap-2">
            {course.badge && <Badge tone={badgeTone[course.badge] || 'brand'}>{course.badge}</Badge>}
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              {course.rating}
            </span>
          </div>
        </div>

        <div className="relative mt-5 flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.14em]">
          <span className="text-slate-400 dark:text-slate-500">{course.category}</span>
          <span className="text-slate-300 dark:text-slate-600">/</span>
          <span className={difficultyText[course.difficulty]}>{course.difficulty}</span>
        </div>

        <h3 className="relative mt-2 font-display text-xl font-bold leading-snug text-slate-900 transition-colors group-hover/card:text-brand-600 dark:text-white dark:group-hover/card:text-brand-300">
          {course.title}
        </h3>
        <p className="relative mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {course.description}
        </p>

        <div className="relative mt-4 flex flex-wrap gap-1.5">
          {course.topics?.slice(0, 3).map((topic) => (
            <span key={topic} className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
              {topic}
            </span>
          ))}
        </div>

        <div className="relative mt-auto pt-5">
          <div className="flex items-center gap-4 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" aria-hidden="true" />{course.hours}h</span>
            <span className="inline-flex items-center gap-1.5"><Layers className="h-3.5 w-3.5" aria-hidden="true" />{course.lessons}</span>
            <span className="ml-auto inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5" aria-hidden="true" />{(course.students / 1000).toFixed(1)}k</span>
          </div>
          <div className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-100 px-4 py-2.5 font-display text-sm font-semibold text-slate-700 transition-colors group-hover/card:bg-brand-600 group-hover/card:text-white dark:bg-slate-800 dark:text-slate-200">
            View details
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/card:translate-x-1" aria-hidden="true" />
          </div>
        </div>
      </motion.article>
    </motion.li>
  )
}

// What every track includes (generic perks shown in the detail view).
const includes = [
  { icon: Code2, label: 'In-browser code editor' },
  { icon: FileCheck, label: 'Instant test cases & feedback' },
  { icon: BookOpen, label: 'Editorial solutions for every problem' },
  { icon: Award, label: 'Certificate of completion' },
]

function CourseModal({ course, onClose }) {
  const closeRef = useRef(null)

  // Lock scroll, close on Escape, focus the close button while open.
  useEffect(() => {
    if (!course) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [course, onClose])

  return createPortal(
    <AnimatePresence>
      {course && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-4">
          <motion.div
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-modal-title"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl dark:bg-slate-900"
          >
            {/* Gradient banner */}
            <div className={`relative shrink-0 overflow-hidden bg-gradient-to-br ${course.gradient} p-6 sm:p-7`}>
              <div className="absolute inset-0 bg-grid-dark bg-[size:22px_22px] opacity-25" />
              {(() => {
                const Icon = iconMap[course.icon] || GraduationCap
                return <Icon className="absolute -bottom-6 -right-4 h-32 w-32 text-white/10" aria-hidden="true" strokeWidth={1.5} />
              })()}
              <button
                ref={closeRef}
                onClick={onClose}
                aria-label="Close"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="relative flex items-center gap-3">
                {course.badge && <Badge tone="slate">{course.badge}</Badge>}
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-xs font-bold text-white backdrop-blur">
                  <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" aria-hidden="true" />
                  {course.rating}
                </span>
              </div>
              <h3 id="course-modal-title" className="relative mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                {course.title}
              </h3>
              <p className="relative mt-1 text-sm font-semibold uppercase tracking-wider text-white/80">
                {course.category} · {course.difficulty}
              </p>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-7">
              {/* Stats */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Clock, value: `${course.hours}h`, label: 'Content' },
                  { icon: Layers, value: course.lessons, label: 'Lessons' },
                  { icon: Users, value: `${(course.students / 1000).toFixed(1)}k`, label: 'Enrolled' },
                ].map((s) => (
                  <div key={s.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-center dark:border-slate-800 dark:bg-slate-800/50">
                    <s.icon className="mx-auto h-5 w-5 text-brand-500" aria-hidden="true" />
                    <div className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">{s.value}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">{s.label}</div>
                  </div>
                ))}
              </div>

              <h4 className="mt-6 font-display text-sm font-bold uppercase tracking-wider text-slate-500">About this track</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{course.description}</p>

              <h4 className="mt-6 font-display text-sm font-bold uppercase tracking-wider text-slate-500">What you&apos;ll master</h4>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {course.topics?.map((topic) => (
                  <li key={topic} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-500" aria-hidden="true" />
                    {topic}
                  </li>
                ))}
              </ul>

              <h4 className="mt-6 font-display text-sm font-bold uppercase tracking-wider text-slate-500">This track includes</h4>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {includes.map((item) => (
                  <li key={item.label} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                    <item.icon className="h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>

            {/* Sticky footer CTA */}
            <div className="shrink-0 border-t border-slate-200 bg-white/80 p-4 backdrop-blur sm:p-5 dark:border-slate-800 dark:bg-slate-900/80">
              <div className="flex items-center gap-3">
                <div className="mr-auto">
                  <div className="font-display text-lg font-bold text-slate-900 dark:text-white">Free to start</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">No credit card required</div>
                </div>
                <Button href="#cta" onClick={onClose} size="md">
                  Enroll Now
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

export default function Courses() {
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900)
    return () => clearTimeout(timer)
  }, [])

  const filters = ['All', ...courseCategories]
  const visible = useMemo(
    () => (filter === 'All' ? courses : courses.filter((c) => c.category === filter)),
    [filter],
  )

  return (
    <section id="courses" aria-labelledby="courses-heading" className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-20 top-10 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.18),transparent_60%)] blur-2xl dark:bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.35),transparent_60%)]" />
        <div className="absolute -right-20 bottom-10 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.16),transparent_60%)] blur-2xl dark:bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.32),transparent_60%)]" />
        <div className="absolute inset-0 bg-grid-light bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)] dark:bg-grid-dark" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Courses & test series"
          eyebrowTone="accent"
          eyebrowIcon={GraduationCap}
          id="courses-heading"
          title="Choose your"
          highlight="prep track"
          subtitle="Structured courses and full-length test series. Tap any track to explore its full curriculum."
        />

        <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter courses by category">
          {filters.map((cat) => {
            const active = filter === cat
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                  active
                    ? 'scale-105 bg-gradient-to-r from-brand-600 to-plum-600 text-white shadow-lg shadow-brand-600/25'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:text-brand-600 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700 dark:hover:text-brand-300'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        <ul className="mt-12 flex flex-wrap justify-center gap-6">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <CourseSkeleton key={i} />)
            : visible.map((course, i) => (
                <CourseCard key={course.title} course={course} position={i} onSelect={setSelected} />
              ))}
        </ul>
      </div>

      <CourseModal course={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
