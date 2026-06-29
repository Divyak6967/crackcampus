import { motion } from 'framer-motion'
import Badge from './Badge'
import { fadeUp, staggerContainer, viewportOnce } from '../../utils/motion'

// Consistent centered section header: eyebrow badge + title + subtitle.
// Keeps every section's typographic rhythm identical.
export default function SectionHeading({
  eyebrow,
  eyebrowTone = 'brand',
  eyebrowIcon: Icon,
  title,
  highlight,
  subtitle,
  align = 'center',
  className = '',
  id,
}) {
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start'

  return (
    <motion.div
      variants={staggerContainer(0.12)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={`flex max-w-2xl flex-col ${alignment} ${className}`}
    >
      {eyebrow && (
        <motion.div variants={fadeUp} className="mb-4">
          <Badge tone={eyebrowTone}>
            {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
            {eyebrow}
          </Badge>
        </motion.div>
      )}

      <motion.h2
        id={id}
        variants={fadeUp}
        className="font-display text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white"
      >
        {title}{' '}
        {highlight && <span className="text-gradient">{highlight}</span>}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={fadeUp}
          className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  )
}
