import { motion } from 'framer-motion'
import { Code2, Calculator, Mic, FileText, LineChart, Building2, Sparkles, ArrowUpRight } from 'lucide-react'
import { features } from '../../data/features'
import SectionHeading from '../ui/SectionHeading'
import { fadeUp, staggerContainer, viewportOnce } from '../../utils/motion'

// Map data icon names to lucide components.
const iconMap = { Code2, Calculator, Mic, FileText, LineChart, Building2 }

function FeatureCard({ feature, index }) {
  const Icon = iconMap[feature.icon]
  return (
    <motion.li
      variants={fadeUp}
      style={{ '--glow': feature.glow }}
      className="group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-[0_24px_50px_-12px_var(--glow)] dark:border-slate-800 dark:bg-slate-900/60"
    >
      {/* Soft colored glow halo behind the icon, grows on hover */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${feature.gradient} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20`}
      />

      <div className="relative">
        {/* Icon tile with a pulsing ring on hover */}
        <div className="relative mb-6 inline-flex">
          <span
            aria-hidden="true"
            className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-60`}
          />
          <span
            className={`relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient} text-white shadow-lg transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-[-6deg] group-hover:scale-110`}
          >
            {Icon && <Icon className="h-7 w-7" aria-hidden="true" />}
          </span>
        </div>

        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          {feature.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {feature.description}
        </p>

        {/* Hover-revealed "Explore" link */}
        <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-[var(--glow)] opacity-0 transition-all duration-300 group-hover:opacity-100">
          <span className="-translate-x-1 transition-transform duration-300 group-hover:translate-x-0">
            Explore
          </span>
          <ArrowUpRight className="h-4 w-4 -translate-x-1 transition-transform duration-300 group-hover:translate-x-0" aria-hidden="true" />
        </div>
      </div>

      {/* Animated accent line that draws across the bottom on hover */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-[var(--glow)] to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100"
      />
    </motion.li>
  )
}

export default function Features() {
  return (
    <section id="features" aria-labelledby="features-heading" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Everything you need"
          eyebrowIcon={Sparkles}
          id="features-heading"
          title="One platform to crack"
          highlight="every round"
          subtitle="From your first line of code to your final HR interview, CrackTheCampus gives you the tools, practice, and guidance to win."
        />

        <motion.ul
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
