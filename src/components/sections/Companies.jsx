import {
  SiGoogle,
  SiMeta,
  SiApple,
  SiNetflix,
  SiInfosys,
  SiTcs,
  SiWipro,
  SiAccenture,
  SiIntel,
  SiCisco,
  SiSamsung,
  SiSalesforce,
  SiNvidia,
} from 'react-icons/si'
import { Building2 } from 'lucide-react'
import { companies, companiesRowOne, companiesRowTwo } from '../../data/companies'
import SectionHeading from '../ui/SectionHeading'

// Only brand glyphs that exist in the icon set are mapped; the rest render as
// clean wordmarks so nothing breaks and the row stays visually consistent.
const logoMap = {
  SiGoogle, SiMeta, SiApple, SiNetflix, SiInfosys, SiTcs,
  SiWipro, SiAccenture, SiIntel, SiCisco, SiSamsung, SiSalesforce, SiNvidia,
}

function CompanyPill({ company }) {
  const Icon = company.icon ? logoMap[company.icon] : null
  return (
    <div
      className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-2xl border border-slate-200 bg-white px-6 py-3.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
      style={{ '--brand': company.color }}
    >
      {Icon ? (
        <Icon
          className="h-5 w-5 text-slate-400 transition-colors duration-300 group-hover:[color:var(--brand)] dark:text-slate-500"
          aria-hidden="true"
        />
      ) : (
        <Building2
          className="h-5 w-5 text-slate-300 transition-colors duration-300 group-hover:[color:var(--brand)] dark:text-slate-600"
          aria-hidden="true"
        />
      )}
      <span className="text-base font-bold text-slate-600 transition-colors duration-300 group-hover:text-slate-900 dark:text-slate-300 dark:group-hover:text-white">
        {company.name}
      </span>
    </div>
  )
}

// One seamless scrolling row (list duplicated so the -50% translate loops).
function MarqueeRow({ items, direction = 'left' }) {
  const animation = direction === 'left' ? 'animate-marquee' : 'animate-marquee-reverse'
  return (
    <div className="flex overflow-hidden py-2" aria-hidden="true">
      <div className={`marquee-track flex shrink-0 items-center gap-4 pr-4 ${animation}`}>
        {[...items, ...items].map((company, i) => (
          <CompanyPill key={`${company.name}-${i}`} company={company} />
        ))}
      </div>
    </div>
  )
}

export default function Companies() {
  const allNames = companies.map((c) => c.name).join(', ')

  return (
    <section id="companies" aria-labelledby="companies-heading" className="overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Where our students land"
          eyebrowIcon={Building2}
          id="companies-heading"
          title="Our students now work at the"
          highlight="world's best"
          subtitle="From global product leaders to top service firms — our alumni are everywhere that matters."
        />
      </div>

      <p className="sr-only">Hiring partners include: {allNames}.</p>

      <div className="relative mt-12">
        {/* Edge fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-32 dark:from-slate-950" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-32 dark:from-slate-950" />

        <div className="space-y-4">
          <MarqueeRow items={companiesRowOne} direction="left" />
          <MarqueeRow items={companiesRowTwo} direction="right" />
        </div>
      </div>
    </section>
  )
}
