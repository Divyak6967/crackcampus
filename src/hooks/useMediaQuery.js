import { useEffect, useState } from 'react'

// Subscribes to a media query and returns whether it currently matches.
// Used to gate desktop-only flourishes (custom cursor, mouse glow).
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia(query)
    setMatches(mq.matches)
    const onChange = (e) => setMatches(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [query])

  return matches
}
