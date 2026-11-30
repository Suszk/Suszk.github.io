import { useEffect, useRef } from 'react'

// Loads and plays a muted background video only while it is on screen.
export default function useInViewVideo() {
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current
    if (!v || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (v.preload === 'none') { v.preload = 'auto'; v.load() } v.play().catch(() => {}) }
      else v.pause()
    }, { rootMargin: '200px 0px' })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  return ref
}
