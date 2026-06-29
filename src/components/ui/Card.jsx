import { cn } from '../../utils/cn'

// Generic surface card. `glass` swaps the solid fill for a frosted panel;
// the gradient-border utility paints an animated 1px ring on hover.
export default function Card({
  children,
  className = '',
  hover = true,
  glass = false,
  ...props
}) {
  return (
    <div
      className={cn(
        'gradient-border rounded-2xl p-6 transition-all duration-300',
        glass
          ? 'glass shadow-soft'
          : 'border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/60',
        hover &&
          'hover:-translate-y-1.5 hover:shadow-glow dark:hover:border-brand-500/40',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
