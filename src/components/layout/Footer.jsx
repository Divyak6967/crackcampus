import { useState } from 'react'
import { Linkedin, Instagram, Youtube, Github, Mail, Phone, MapPin, ArrowRight, CheckCircle2, Heart } from 'lucide-react'
import { FaXTwitter } from 'react-icons/fa6'
import Logo from '../ui/Logo'
import { footerColumns, contactInfo } from '../../data/navigation'

const socials = [
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
  { icon: FaXTwitter, label: 'X (Twitter)', href: '#' },
  { icon: Github, label: 'GitHub', href: '#' },
]

const contactRows = [
  { icon: Mail, value: contactInfo.email, href: `mailto:${contactInfo.email}` },
  { icon: Phone, value: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/\s/g, '')}` },
  { icon: MapPin, value: contactInfo.address, href: null },
]

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    setSubscribed(true)
  }

  return (
    // Forced-dark wrapper: a grounded dark footer regardless of page theme.
    <div className="dark">
      <footer className="relative overflow-hidden bg-slate-950 text-slate-400">
        {/* Decorative background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.30),transparent_60%)] blur-2xl" />
          <div className="absolute right-0 top-1/4 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.22),transparent_60%)] blur-2xl" />
          <div className="absolute inset-0 bg-grid-dark bg-[size:46px_46px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_80%)]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
          {/* Newsletter band */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand-600/25 via-plum-600/15 to-slate-900/40 p-8 sm:p-10">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[radial-gradient(circle_at_center,rgba(162,148,249,0.35),transparent_60%)] blur-2xl" />
            <div className="relative grid gap-6 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Your next offer starts with one click
                </h2>
                <p className="mt-2 max-w-md text-slate-300">
                  Join 50,000+ students getting curated prep tips, drive alerts, and free resources every week.
                </p>
              </div>

              <div className="lg:justify-self-end lg:text-right">
                {subscribed ? (
                  <p className="inline-flex items-center gap-2 rounded-2xl bg-accent-500/15 px-5 py-3.5 font-display text-sm font-semibold text-accent-300">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    You&apos;re in! Watch your inbox.
                  </p>
                ) : (
                  <form onSubmit={handleSubscribe} className="w-full">
                    <label htmlFor="newsletter" className="sr-only">Email address</label>
                    <div className="flex w-full gap-2 rounded-2xl border border-white/15 bg-white/5 p-1.5 backdrop-blur focus-within:border-brand-400/60 sm:w-[26rem] lg:ml-auto">
                      <input
                        id="newsletter"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@college.edu"
                        className="w-full bg-transparent px-3 text-sm text-white placeholder:text-slate-400 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-brand-500 to-plum-600 px-4 py-2.5 font-display text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                      >
                        Subscribe
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Main grid */}
          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            {/* Brand */}
            <div className="lg:col-span-4">
              <Logo />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
                The all-in-one platform to crack campus placements — coding, aptitude, mock interviews,
                and company-specific prep in one place.
              </p>
              <div className="mt-6 flex items-center gap-3">
                {socials.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-brand-400/60 hover:bg-brand-500/10 hover:text-white"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
              {footerColumns.map((col) => (
                <div key={col.title}>
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                    {col.title}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="group inline-flex items-center font-display text-sm text-slate-300 transition-colors hover:text-white"
                        >
                          <span className="h-px w-0 bg-brand-400 transition-all duration-300 group-hover:mr-2 group-hover:w-4" />
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Contact */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                Contact
              </h3>
              <ul className="mt-4 space-y-3">
                {contactRows.map(({ icon: Icon, value, href }) => (
                  <li key={value} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-brand-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {href ? (
                      <a href={href} className="pt-1.5 transition-colors hover:text-white">
                        {value}
                      </a>
                    ) : (
                      <span className="pt-1.5">{value}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
            <p className="font-display text-sm text-slate-500">
              © {new Date().getFullYear()} CrackTheCampus. All rights reserved.
            </p>
            <p className="inline-flex items-center gap-1.5 text-sm text-slate-500">
              Made with <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" aria-hidden="true" /> in India
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="font-display text-sm text-slate-400 transition-colors hover:text-white">
                Privacy Policy
              </a>
              <a href="#" className="font-display text-sm text-slate-400 transition-colors hover:text-white">
                Terms of Service
              </a>
            </div>
          </div>
        </div>

        {/* Giant brand watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden"
        >
          <div className="bg-gradient-to-b from-white/[0.05] to-transparent bg-clip-text text-center font-display text-[19vw] font-bold leading-[0.8] text-transparent">
            CrackTheCampus
          </div>
        </div>
      </footer>
    </div>
  )
}
