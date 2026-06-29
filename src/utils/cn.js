// Tiny className joiner — filters out falsy values so conditional classes stay tidy.
// (No clsx dependency needed for this scale.)
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}
