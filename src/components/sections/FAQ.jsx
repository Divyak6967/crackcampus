import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, HelpCircle, MessagesSquare, Clock, ArrowRight } from 'lucide-react'
import { faqs } from '../../data/faq'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { fadeUp, staggerContainer, viewportOnce } from '../../utils/motion'

function FaqItem({ faq, index, isOpen, onToggle }) {
  const panelId = `faq-panel-${index}`
  const buttonId = `faq-button-${index}`
  const num = String(index + 1).padStart(2, '0')

  return (
    <motion.div
      variants={fadeUp}
      className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
        isOpen
          ? 'border-brand-300 bg-brand-50/60 shadow-soft dark:border-brand-500/40 dark:bg-brand-500/5'
          : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700'
      }`}
    >
      <h3>
        <button
          id={buttonId}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-500 sm:px-6 sm:py-5"
        >
          <span
            className={`font-display text-sm font-bold tabular-nums transition-colors ${
              isOpen ? 'text-brand-600 dark:text-brand-400' : 'text-slate-300 dark:text-slate-600'
            }`}
          >
            {num}
          </span>
          <span className="flex-1 font-display text-base font-semibold text-slate-900 sm:text-lg dark:text-white">
            {faq.question}
          </span>
          <motion.span
            animate={{ rotate: isOpen ? 135 : 0 }}
            transition={{ duration: 0.25 }}
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
              isOpen ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
          </motion.span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 pl-[3.25rem] pr-5 text-sm leading-relaxed text-slate-600 sm:pb-6 sm:pl-[3.75rem] sm:pr-6 sm:text-base dark:text-slate-400">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Left: sticky intro + support card */}
          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <motion.div variants={fadeUp}>
              <Badge tone="plum">
                <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Questions, answered
              </Badge>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              id="faq-heading"
              className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white"
            >
              Frequently asked{' '}
              <span className="text-gradient">questions</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Everything you need to know before you start. Still curious? Our team is one message away.
            </motion.p>

            {/* Support card */}
            <motion.div
              variants={fadeUp}
              className="relative mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/60"
            >
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br from-brand-500/20 to-plum-500/20 blur-2xl" />
              <div className="relative">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-plum-600 text-white shadow-lg shadow-brand-600/30">
                  <MessagesSquare className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                  Still have questions?
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Can&apos;t find what you&apos;re looking for? Chat with our team and we&apos;ll help you out.
                </p>

                <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-accent-500/10 px-3 py-1 text-xs font-semibold text-accent-700 dark:text-accent-300">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Avg. reply time under 24 hours
                </div>

                <Button href="#contact" className="mt-5 w-full">
                  Contact our team
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Button>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: accordion */}
          <motion.div
            variants={staggerContainer(0.07)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="space-y-3"
          >
            {faqs.map((faq, i) => (
              <FaqItem
                key={faq.question}
                faq={faq}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex((cur) => (cur === i ? -1 : i))}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
