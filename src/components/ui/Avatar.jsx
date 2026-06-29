// Initials-based colored circle avatar. Derives initials from the name.
function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export default function Avatar({ name, gradient = 'from-brand-500 to-violet-500', size = 'md' }) {
  const sizes = {
    xs: 'h-9 w-9 text-xs',
    sm: 'h-10 w-10 text-sm',
    md: 'h-12 w-12 text-base',
    lg: 'h-14 w-14 text-lg',
    xl: 'h-16 w-16 text-xl',
  }

  return (
    <div
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br font-bold text-white ${gradient} ${sizes[size]}`}
    >
      {getInitials(name)}
    </div>
  )
}
