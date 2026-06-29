import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, X, Calendar, BookOpen, Phone } from 'lucide-react'

const actions = [
  { icon: Calendar, label: 'Book a demo', href: '#cta' },
  { icon: BookOpen, label: 'Browse courses', href: '#courses' },
  { icon: Phone, label: 'Talk to a mentor', href: '#contact' },
]

// Expandable floating action button (bottom-right). Speed-dial style menu with
// labelled shortcuts to high-intent actions.
export default function FloatingActionButton() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.ul
            initial="hidden"
            animate="show"
            exit="hidden"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.06 } },
            }}
            className="flex flex-col items-end gap-3"
          >
            {actions.map(({ icon: Icon, label, href }) => (
              <motion.li
                key={label}
                variants={{
                  hidden: { opacity: 0, y: 12, scale: 0.8 },
                  show: { opacity: 1, y: 0, scale: 1 },
                }}
              >
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center gap-3"
                >
                  <span className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white shadow-lg dark:bg-white dark:text-slate-900">
                    {label}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-600 shadow-lg transition-colors group-hover:border-brand-400 dark:border-slate-700 dark:bg-slate-900 dark:text-brand-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close quick actions' : 'Open quick actions'}
        aria-expanded={open}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.92 }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-plum-600 text-white shadow-xl shadow-brand-600/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950"
      >
        {/* Pulsing ring to draw attention when closed */}
        {!open && (
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand-500/50" aria-hidden="true" />
        )}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? 'close' : 'open'}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </div>
  )
}
