import { motion } from 'framer-motion'
import { Rocket, CalendarClock, CheckCircle2, Star, Trophy, Sparkles } from 'lucide-react'
import Button from '../ui/Button'
import { fadeUp, staggerContainer, viewportOnce } from '../../utils/motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const perks = ['Free forever plan', 'No credit card', 'Cancel anytime']

// Overlapping avatar stack for social proof.
const avatars = [
  { initials: 'AS', gradient: 'from-brand-500 to-plum-500' },
  { initials: 'RV', gradient: 'from-amber-500 to-orange-500' },
  { initials: 'PN', gradient: 'from-emerald-500 to-teal-500' },
  { initials: 'KR', gradient: 'from-cyan-500 to-blue-500' },
  { initials: 'SP', gradient: 'from-rose-500 to-pink-500' },
]

export default function CTA() {
  const reduced = usePrefersReducedMotion()
  const float = (y, delay) =>
    reduced ? {} : { animate: { y: [0, y, 0] }, transition: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay } }

  return (
    <section id="cta" aria-labelledby="cta-heading" className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="relative mx-auto max-w-6xl">
        {/* Animated glowing border */}
        <div aria-hidden="true" className="aurora-ring absolute -inset-px z-0 rounded-[2.5rem] opacity-70" />

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative z-10 overflow-hidden rounded-[2.5rem] bg-slate-950 px-6 py-16 text-center sm:px-12 sm:py-20"
        >
          {/* Aurora background */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -left-16 top-0 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.45),transparent_60%)] blur-2xl" />
            <div className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.40),transparent_60%)] blur-2xl" />
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.18),transparent_60%)] blur-2xl" />
            <div className="absolute inset-0 bg-grid-dark bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
          </div>

          {/* Floating context chips (desktop) */}
          <motion.div
            {...float(-14, 0)}
            className="absolute left-6 top-10 hidden items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-3 py-2 backdrop-blur lg:flex"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-500/20 text-accent-300">
              <CheckCircle2 className="h-4 w-4" />
            </span>
            <div className="text-left">
              <div className="text-[11px] font-bold text-white">Offer Received</div>
              <div className="text-[10px] text-slate-300">₹44 LPA · Amazon</div>
            </div>
          </motion.div>

          <motion.div
            {...float(12, 1.2)}
            className="absolute right-6 top-16 hidden items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-3 py-2 backdrop-blur lg:flex"
          >
            <Trophy className="h-5 w-5 text-amber-300" />
            <div className="text-left">
              <div className="text-[11px] font-bold text-white">Top 1% Rank</div>
              <div className="text-[10px] text-slate-300">National Leaderboard</div>
            </div>
          </motion.div>

          <motion.div
            {...float(-10, 0.6)}
            className="absolute bottom-12 left-10 hidden items-center gap-1.5 rounded-2xl border border-white/10 bg-white/10 px-3 py-2 backdrop-blur lg:flex"
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
            ))}
            <span className="ml-1 text-[11px] font-semibold text-white">4.9</span>
          </motion.div>

          {/* Content */}
          <div className="relative mx-auto max-w-2xl">
            {/* Social proof: avatar stack */}
            <motion.div variants={fadeUp} className="mb-6 flex items-center justify-center gap-3">
              <div className="flex -space-x-2.5">
                {avatars.map((a) => (
                  <span
                    key={a.initials}
                    className={`flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br ${a.gradient} text-[10px] font-bold text-white ring-2 ring-slate-950`}
                  >
                    {a.initials}
                  </span>
                ))}
              </div>
              <div className="text-left text-xs">
                <div className="flex items-center gap-1 font-semibold text-white">
                  <Sparkles className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
                  Join 50,000+ students
                </div>
                <div className="text-slate-400">Rated 4.9/5 by learners</div>
              </div>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              id="cta-heading"
              className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Start your placement{' '}
              <span className="bg-gradient-to-r from-brand-300 via-plum-300 to-accent-300 bg-clip-text text-transparent">
                journey
              </span>{' '}
              today
            </motion.h2>

            <motion.p variants={fadeUp} className="mx-auto mt-5 max-w-xl text-lg text-slate-300">
              Your dream offer is closer than you think. Join free and start practising in under a
              minute — no strings attached.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <Button href="#home" variant="accent" size="lg">
                <Rocket className="h-5 w-5" aria-hidden="true" />
                Start Free
              </Button>
              <Button
                href="#contact"
                size="lg"
                className="border border-white/20 bg-white/10 text-white backdrop-blur hover:bg-white/20"
              >
                <CalendarClock className="h-5 w-5" aria-hidden="true" />
                Schedule Demo
              </Button>
            </motion.div>

            <motion.ul
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-300"
            >
              {perks.map((perk) => (
                <li key={perk} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-accent-300" aria-hidden="true" />
                  {perk}
                </li>
              ))}
            </motion.ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
