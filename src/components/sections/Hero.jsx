import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import {
  Rocket,
  Compass,
  PlayCircle,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  Trophy,
  Star,
  Terminal,
} from 'lucide-react'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import { fadeUp, staggerContainer } from '../../utils/motion'

const heroStats = [
  { value: '50K+', label: 'Students' },
  { value: '500+', label: 'Companies' },
  { value: '10M+', label: 'Questions Solved' },
  { value: '95%', label: 'Placement Rate' },
]

export default function Hero() {
  // Mouse parallax: pointer position drives a subtle tilt of the illustration.
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 18 })

  const handleMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const handleMouseLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-40 lg:pb-24"
    >
      <HeroBackground />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:px-8">
        {/* Left: copy */}
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          animate="show"
          className="text-center lg:text-left"
        >
          <motion.div variants={fadeUp} className="mb-5 flex justify-center lg:justify-start">
            <Badge tone="brand">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              India&apos;s #1 campus placement platform
            </Badge>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            id="hero-heading"
            className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.75rem] dark:text-white"
          >
            Crack Your Dream{' '}
            <span className="relative whitespace-nowrap">
              <span className="text-gradient animate-gradient bg-[length:200%_auto]">Placement</span>
            </span>{' '}
            with Confidence
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-600 lg:mx-0 dark:text-slate-300"
          >
            Master coding, aptitude, and interviews on one platform. Practice with real company
            questions, get AI-powered mock interviews, and turn preparation into offer letters.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
          >
            <Button href="#cta" variant="primary" size="lg" aria-label="Start preparing for free">
              <Rocket className="h-5 w-5" aria-hidden="true" />
              Start Free
            </Button>
            <Button href="#courses" variant="secondary" size="lg" aria-label="Explore courses">
              <Compass className="h-5 w-5" aria-hidden="true" />
              Explore Courses
            </Button>
            <Button href="#cta" variant="ghost" size="lg" aria-label="Watch product demo">
              <PlayCircle className="h-5 w-5" aria-hidden="true" />
              Watch Demo
            </Button>
          </motion.div>

          {/* Trust line */}
          <motion.p variants={fadeUp} className="mt-5 text-sm text-slate-500 dark:text-slate-400">
            <CheckCircle2 className="mr-1.5 inline h-4 w-4 text-accent-500" aria-hidden="true" />
            No credit card required · Free forever plan
          </motion.p>

          {/* Stats row */}
          <motion.dl
            variants={fadeUp}
            className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200/70 pt-8 sm:grid-cols-4 dark:border-slate-800"
          >
            {heroStats.map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-xs text-slate-500 sm:text-sm dark:text-slate-400">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Right: parallax illustration */}
        <motion.div
          ref={ref}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          style={{ perspective: 1000 }}
          className="relative hidden sm:block"
        >
          <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}>
            <HeroIllustration />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

// Layered hero backdrop built from real DOM gradient layers (no SVG masks,
// which Chrome can drop when used as a CSS background-image).
function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Vivid aurora glows */}
      <div className="absolute -top-40 left-1/2 h-[44rem] w-[72rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.30),transparent_60%)] blur-2xl dark:bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.50),transparent_60%)]" />
      <div className="absolute -left-28 -top-10 h-[30rem] w-[30rem] animate-blob rounded-full bg-[radial-gradient(circle_at_center,rgba(162,148,249,0.30),transparent_62%)] blur-2xl dark:bg-[radial-gradient(circle_at_center,rgba(162,148,249,0.45),transparent_62%)]" />
      <div className="absolute -right-24 top-0 h-[34rem] w-[34rem] animate-blob rounded-full bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.28),transparent_62%)] blur-2xl [animation-delay:3s] dark:bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.42),transparent_62%)]" />
      <div className="absolute bottom-[-6rem] left-1/4 h-[28rem] w-[28rem] animate-blob rounded-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.18),transparent_62%)] blur-2xl [animation-delay:6s] dark:bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.28),transparent_62%)]" />
      {/* Grid for structure, faded toward the edges */}
      <div className="absolute inset-0 bg-grid-light bg-[size:42px_42px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)] dark:bg-grid-dark" />
    </div>
  )
}

// Floating glass UI cards arranged around a central dashboard mockup.
function HeroIllustration() {
  const floatTransition = { duration: 6, repeat: Infinity, ease: 'easeInOut' }

  return (
    <div className="relative mx-auto max-w-md lg:max-w-none" style={{ transformStyle: 'preserve-3d' }}>
      {/* Central dashboard card */}
      <div className="glass relative z-10 rounded-3xl p-5 shadow-2xl">
        {/* Code editor mock */}
        <div className="rounded-2xl bg-slate-900 p-4 font-mono text-[11px] leading-relaxed shadow-inner">
          <div className="mb-3 flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="ml-2 inline-flex items-center gap-1 text-slate-400">
              <Terminal className="h-3 w-3" /> twoSum.js
            </span>
          </div>
          <pre className="text-slate-300">
            <span className="text-plum-400">function</span> <span className="text-brand-300">twoSum</span>(nums, t) {'{'}
            {'\n'}  <span className="text-plum-400">const</span> seen = <span className="text-plum-400">new</span> Map()
            {'\n'}  <span className="text-plum-400">for</span> (<span className="text-plum-400">let</span> i = 0; i {'<'} nums.length; i++) {'{'}
            {'\n'}    <span className="text-plum-400">const</span> d = t - nums[i]
            {'\n'}    <span className="text-plum-400">if</span> (seen.has(d)) <span className="text-plum-400">return</span> [seen.get(d), i]
            {'\n'}    seen.set(nums[i], i)
            {'\n'}  {'}'}
            {'\n'}{'}'}
          </pre>
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-1.5 text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" /> All 24 test cases passed
          </div>
        </div>

        {/* Mini analytics row */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white/70 p-3 dark:bg-white/5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Accuracy</span>
              <TrendingUp className="h-4 w-4 text-accent-500" />
            </div>
            <div className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">92%</div>
            <div className="mt-2 flex items-end gap-1">
              {[40, 60, 45, 80, 65, 95].map((h, i) => (
                <span
                  key={i}
                  className="w-full rounded-sm bg-gradient-to-t from-brand-500 to-plum-400"
                  style={{ height: `${h * 0.35}px` }}
                />
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-white/70 p-3 dark:bg-white/5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Streak</span>
              <Trophy className="h-4 w-4 text-amber-500" />
            </div>
            <div className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">47 days</div>
            <div className="mt-3 grid grid-cols-7 gap-1">
              {Array.from({ length: 14 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-2.5 rounded-sm ${i % 5 === 3 ? 'bg-slate-200 dark:bg-slate-700' : 'bg-accent-500/80'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating chip: offer letter */}
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={floatTransition}
        style={{ transform: 'translateZ(60px)' }}
        className="glass absolute -left-6 top-10 z-20 flex items-center gap-2 rounded-2xl px-4 py-3 shadow-xl"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-500/15 text-accent-600 dark:text-accent-400">
          <CheckCircle2 className="h-5 w-5" />
        </span>
        <div>
          <div className="text-xs font-bold text-slate-900 dark:text-white">Offer Received 🎉</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">₹44 LPA · Amazon</div>
        </div>
      </motion.div>

      {/* Floating chip: rank */}
      <motion.div
        animate={{ y: [0, 14, 0] }}
        transition={{ ...floatTransition, delay: 1.5 }}
        style={{ transform: 'translateZ(80px)' }}
        className="glass absolute -right-4 top-28 z-20 flex items-center gap-2 rounded-2xl px-4 py-3 shadow-xl"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500/15 text-brand-600 dark:text-brand-300">
          <Trophy className="h-5 w-5" />
        </span>
        <div>
          <div className="text-xs font-bold text-slate-900 dark:text-white">Top 1% Rank</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">National Leaderboard</div>
        </div>
      </motion.div>

      {/* Floating chip: rating */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ ...floatTransition, delay: 0.8 }}
        style={{ transform: 'translateZ(50px)' }}
        className="glass absolute -bottom-5 left-10 z-20 flex items-center gap-2 rounded-2xl px-4 py-2.5 shadow-xl"
      >
        <div className="flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          ))}
        </div>
        <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">4.9 / 5</span>
      </motion.div>
    </div>
  )
}
