import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare } from 'lucide-react'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import { contactInfo } from '../../data/navigation'
import { fadeUp, slideRight, slideLeft, staggerContainer, viewportOnce } from '../../utils/motion'

const channels = [
  { icon: Mail, label: 'Email us', value: contactInfo.email, href: `mailto:${contactInfo.email}` },
  { icon: Phone, label: 'Call us', value: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/\s/g, '')}` },
  { icon: MapPin, label: 'Visit us', value: contactInfo.address, href: null },
]

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-900 dark:text-white'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Demo only — no backend. Surface a success state for the user.
    setSent(true)
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get in touch"
          eyebrowIcon={MessageSquare}
          id="contact-heading"
          title="Let's get you"
          highlight="placed"
          subtitle="Questions about plans, campus partnerships, or mentorship? Send us a note and our team will get back within a day."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          {/* Contact channels */}
          <motion.ul
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="space-y-4"
          >
            {channels.map(({ icon: Icon, label, value, href }) => {
              const inner = (
                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900/60">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-plum-600 text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</div>
                    <div className="mt-0.5 font-semibold text-slate-900 dark:text-white">{value}</div>
                  </div>
                </div>
              )
              return (
                <motion.li key={label} variants={slideRight}>
                  {href ? (
                    <a href={href} className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500">
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </motion.li>
              )
            })}
          </motion.ul>

          {/* Form */}
          <motion.div variants={slideLeft} initial="hidden" whileInView="show" viewport={viewportOnce}>
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-accent-200 bg-accent-50 p-10 text-center dark:border-accent-500/30 dark:bg-accent-500/10">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-500 text-white">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">Message sent!</h3>
                <p className="mt-2 max-w-sm text-sm text-slate-600 dark:text-slate-300">
                  Thanks for reaching out. Our team will get back to you at the email you provided within one business day.
                </p>
                <Button onClick={() => setSent(false)} variant="secondary" size="md" className="mt-6">
                  Send another
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8 dark:border-slate-800 dark:bg-slate-900/60"
                noValidate
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                      Full name
                    </label>
                    <input id="name" name="name" type="text" required autoComplete="name" placeholder="Ananya Sharma" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                      Email
                    </label>
                    <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@college.edu" className={inputClass} />
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="subject" className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                    Subject
                  </label>
                  <input id="subject" name="subject" type="text" placeholder="I'd like a product demo" className={inputClass} />
                </div>

                <div className="mt-5">
                  <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                    Message
                  </label>
                  <textarea id="message" name="message" rows={4} required placeholder="Tell us what you're preparing for…" className={`${inputClass} resize-none`} />
                </div>

                <Button type="submit" size="lg" className="mt-6 w-full">
                  Send message
                  <Send className="h-4 w-4" aria-hidden="true" />
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
