import { motion } from 'framer-motion'
import { Users, FileQuestion, TrendingUp, Building2, ArrowUpRight } from 'lucide-react'
import { useCountUp } from '../../hooks/useCountUp'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import SectionHeading from '../ui/SectionHeading'
import { fadeUp, staggerContainer, viewportOnce } from '../../utils/motion'

const stats = [
  {
    icon: Users, end: 50000, suffix: '+', label: 'Students', format: true,
    trend: '+24% this year', fill: 86,
    iconBg: 'from-brand-500 to-brand-700', bar: 'from-brand-500 to-brand-600', glow: '#6366f1',
  },
  {
    icon: FileQuestion, end: 10, suffix: 'M+', label: 'Questions Solved',
    trend: 'Live now', fill: 92,
    iconBg: 'from-plum-500 to-plum-700', bar: 'from-plum-500 to-plum-600', glow: '#8b5cf6',
  },
  {
    icon: TrendingUp, end: 95, suffix: '%', label: 'Placement Success',
    trend: 'Industry-leading', fill: 95,
    iconBg: 'from-accent-500 to-accent-700', bar: 'from-accent-500 to-accent-600', glow: '#10b981',
  },
  {
    icon: Building2, end: 500, suffix: '+', label: 'Hiring Partners',
    trend: 'Growing weekly', fill: 78,
    iconBg: 'from-amber-500 to-orange-600', bar: 'from-amber-500 to-orange-500', glow: '#f59e0b',
  },
]

function StatCard({ stat, active }) {
  const value = useCountUp(stat.end, active)
  const display = stat.format ? value.toLocaleString('en-US') : value
  const Icon = stat.icon

  return (
    <motion.div
      variants={fadeUp}
      style={{ '--glow': stat.glow }}
      className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-[0_24px_50px_-12px_var(--glow)] dark:border-slate-800 dark:bg-slate-900/60"
    >
      {/* Corner glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${stat.iconBg} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-25`}
      />

      <div className="relative flex items-start justify-between">
        <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.iconBg} text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}>
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          <ArrowUpRight className="h-3 w-3 text-accent-500" aria-hidden="true" />
          {stat.trend}
        </span>
      </div>

      <div className="relative mt-5">
        <div className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-[2.75rem] dark:text-white">
          {display}
          <span className="text-gradient">{stat.suffix}</span>
        </div>
        <div className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">{stat.label}</div>
      </div>

      {/* Animated accent bar */}
      <div className="relative mt-5 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${stat.bar}`}
          initial={{ width: 0 }}
          animate={{ width: active ? `${stat.fill}%` : 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        />
      </div>
    </motion.div>
  )
}

export default function Statistics() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.25 })

  return (
    <section aria-labelledby="stats-heading" className="py-20 sm:py-24">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="By the numbers"
          eyebrowTone="brand"
          eyebrowIcon={TrendingUp}
          id="stats-heading"
          title="Numbers that reflect"
          highlight="real outcomes"
          subtitle="Trusted by students across India — these aren't promises, they're results."
        />

        <motion.dl
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} active={isVisible} />
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
