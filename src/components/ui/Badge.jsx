// Small pill label. `tone` controls the color scheme.
const tones = {
  brand:
    'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300',
  accent:
    'bg-accent-100 text-accent-700 dark:bg-accent-500/15 dark:text-accent-400',
  plum:
    'bg-plum-500/10 text-plum-700 dark:bg-plum-500/15 dark:text-plum-400',
  emerald:
    'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  amber:
    'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  rose: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
  slate:
    'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
}

export default function Badge({ children, tone = 'brand', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
