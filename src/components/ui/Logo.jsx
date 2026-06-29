// Brand lockup, recreated to match crackthecampus.com: a violet "fast-forward"
// chevron mark beside a stacked CRACK / THE CAMPUS wordmark with "THE" in the
// brand violet (#A294F9). Rebuilt as an SVG (the original ships a white-only
// PNG) so it reads correctly on both light and dark surfaces.
export default function Logo({ className = '' }) {
  return (
    <a
      href="#home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="Crack The Campus home"
    >
      <svg
        viewBox="0 0 44 44"
        className="h-9 w-9 shrink-0 text-slate-900 transition-transform duration-300 group-hover:scale-105 dark:text-white"
        fill="none"
        aria-hidden="true"
      >
        {/* Outlined forward arrow (adapts to surface via currentColor) */}
        <path
          d="M8 9 H25 L37 22 L25 35 H8 L20 22 Z"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {/* Solid violet wedge — the signature accent */}
        <path d="M7 16 H21 L14 29 H0 Z" fill="#A294F9" />
      </svg>

      <span className="flex flex-col font-display leading-[0.92]">
        <span className="text-[0.65rem] font-bold uppercase tracking-[0.22em] text-slate-900 dark:text-white">
          Crack
        </span>
        <span className="text-base font-bold uppercase tracking-tight">
          <span className="text-[#A294F9]">The</span>{' '}
          <span className="text-slate-900 dark:text-white">Campus</span>
        </span>
      </span>
    </a>
  )
}
