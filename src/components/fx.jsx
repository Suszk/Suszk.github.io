import { useEffect, useRef, useState } from 'react'

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches

/* Ambient background: drifting aurora orbs, a grid, and a spotlight that follows the cursor. */
export function Ambient() {
  useEffect(() => {
    if (!finePointer()) return
    const root = document.documentElement
    let raf = 0
    const move = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        root.style.setProperty('--mx', `${e.clientX}px`)
        root.style.setProperty('--my', `${e.clientY}px`)
      })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return (
    <div className="ambient" aria-hidden="true">
      <div className="ambient__orb ambient__orb--a" />
      <div className="ambient__orb ambient__orb--b" />
      <div className="ambient__orb ambient__orb--c" />
      <div className="ambient__grid" />
      <div className="ambient__spot" />
      <div className="ambient__noise" />
    </div>
  )
}

/* Custom cursor: a dot plus a lagging ring that grows over links and buttons. */
export function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  useEffect(() => {
    if (!finePointer() || reduced()) return
    document.body.classList.add('has-cursor')
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf
    const move = (e) => {
      x = e.clientX; y = e.clientY
      const hot = e.target.closest('a, button, [data-cursor]')
      ring.current?.classList.toggle('is-hot', !!hot)
      const label = hot?.getAttribute('data-cursor')
      if (ring.current) ring.current.dataset.label = label || ''
    }
    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`
      raf = requestAnimationFrame(loop)
    }
    const clear = () => { ring.current?.classList.remove('is-hot'); if (ring.current) ring.current.dataset.label = '' }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('click', clear)
    window.addEventListener('hashchange', clear)
    window.addEventListener('popstate', clear)
    loop()
    return () => {
      document.body.classList.remove('has-cursor')
      window.removeEventListener('click', clear)
      window.removeEventListener('hashchange', clear)
      window.removeEventListener('popstate', clear)
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  )
}

/* Fades and lifts children into view once they scroll on screen. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || reduced() || !('IntersectionObserver' in window)) { setSeen(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { rootMargin: '0px 0px -10% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`reveal ${seen ? 'is-in' : ''} ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

/* 3D tilt with a moving glare highlight, for glass cards. */
export function Tilt({ as: Tag = 'div', max = 8, className = '', children, ...rest }) {
  const ref = useRef(null)
  const onMove = (e) => {
    if (!finePointer() || reduced()) return
    const el = ref.current
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.setProperty('--rx', `${(0.5 - py) * max}deg`)
    el.style.setProperty('--ry', `${(px - 0.5) * max}deg`)
    el.style.setProperty('--gx', `${px * 100}%`)
    el.style.setProperty('--gy', `${py * 100}%`)
  }
  const onLeave = () => {
    const el = ref.current
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }
  return (
    <Tag ref={ref} className={`tilt ${className}`} onPointerMove={onMove} onPointerLeave={onLeave} {...rest}>
      {children}
      <span className="tilt__glare" aria-hidden="true" />
    </Tag>
  )
}

/* Button/link that leans toward the cursor. */
export function Magnetic({ children, strength = 0.3 }) {
  const ref = useRef(null)
  const onMove = (e) => {
    if (!finePointer() || reduced()) return
    const el = ref.current
    const r = el.getBoundingClientRect()
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px)`
  }
  const reset = () => { ref.current.style.transform = '' }
  return (
    <span ref={ref} className="magnetic" onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </span>
  )
}

/* Counts up to a number when it scrolls into view. */
export function Counter({ value, prefix = '', suffix = '', duration = 1600 }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (reduced() || !('IntersectionObserver' in window)) { setN(value); return }
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / duration)
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [value, duration])
  return <span ref={ref}>{prefix}{n}{suffix}</span>
}

/* Letters scramble briefly before settling; replays on hover. */
export function Scramble({ text, className = '', duration = 900 }) {
  const [out, setOut] = useState(text)
  const timer = useRef(null)
  const run = () => {
    if (reduced()) return
    clearInterval(timer.current)
    const chars = '!<>-_/[]{}=+*^?#ABCDEFX01'
    const t0 = Date.now()
    timer.current = setInterval(() => {
      const p = (Date.now() - t0) / duration
      if (p >= 1) { clearInterval(timer.current); setOut(text); return }
      setOut(text.split('').map((c, i) => (c === ' ' || p > (i + 1) / (text.length + 1) ? c : chars[Math.floor(Math.random() * chars.length)])).join(''))
    }, 40)
  }
  useEffect(() => { run(); return () => clearInterval(timer.current) }, [text]) // eslint-disable-line react-hooks/exhaustive-deps
  return <span className={className} aria-label={text} onPointerEnter={run} data-cursor="Hi">{out}</span>
}

/* Thin reading-progress line at the very top. */
export function ScrollProgress() {
  const ref = useRef(null)
  useEffect(() => {
    let raf
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`
    }
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll) }
  }, [])
  return <div className="progress" aria-hidden="true"><span ref={ref} /></div>
}

/* Fixed chapter index on the side: shows where you are and jumps between sections. */
export function ChapterNav({ chapters }) {
  const [current, setCurrent] = useState(chapters[0]?.id)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    chapters.forEach((c) => { const el = document.getElementById(c.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [chapters])
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
  const idx = chapters.findIndex((c) => c.id === current)
  return (
    <nav className="chapters glass" aria-label="Page sections">
      <span className="chapters__count">{String(Math.max(idx, 0) + 1).padStart(2, '0')}<i>/{String(chapters.length).padStart(2, '0')}</i></span>
      {chapters.map((c, i) => (
        <button key={c.id} type="button" className={`chapters__item ${c.id === current ? 'is-current' : ''}`} onClick={() => go(c.id)} aria-current={c.id === current ? 'true' : undefined}>
          <span className="chapters__label">{c.label}</span>
          <span className="chapters__dot" aria-hidden="true" />
          <span className="sr-only">{`Section ${i + 1}`}</span>
        </button>
      ))}
    </nav>
  )
}

/* Section heading with chapter number, so the page reads as one story. */
export function SectionHead({ num, label, title, children, row = false }) {
  return (
    <Reveal className={`section__head ${row ? 'section__head--row' : ''}`}>
      <div>
        <p className="chapter-tag"><span>{num}</span>{label}</p>
        <h2 className="h2">{title}</h2>
      </div>
      {children}
    </Reveal>
  )
}
