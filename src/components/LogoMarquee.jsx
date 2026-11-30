import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { clients } from '../data/site.js'

function Mark({ c }) {
  const [failed, setFailed] = useState(!c.logo)
  return failed
    ? <span className="lmq__word">{c.name}</span>
    : <img src={c.logo} alt={c.name} loading="lazy" draggable="false" onError={() => setFailed(true)} />
}

function Item({ c, hidden }) {
  const cls = `lmq__item ${c.logo ? 'has-logo' : ''}`
  const a11y = hidden ? { 'aria-hidden': true, tabIndex: -1 } : {}
  return c.slug
    ? <Link to={`/work/${c.slug}`} {...a11y} className={cls} title={`${c.name} — view project`} data-cursor="View"><Mark c={c} /></Link>
    : <span className={cls} title={c.name} {...a11y}><Mark c={c} /></span>
}

// One compact row of client logos — every brand appears once.
// Scroll by trackpad, drag, or the arrow buttons; it drifts slowly on its own until touched.
export function LogoRow({ logosOnly = false, items = null, reverse = false, arrows = true, reps = 1 }) {
  const wrapRef = useRef(null)
  const trackRef = useRef(null)
  const offset = useRef(0)
  const pausedUntil = useRef(0)
  const hovering = useRef(false)
  const glide = useRef(null) // { from, to, start, dur } for arrow clicks
  const drag = useRef(null)

  // Logos first, wordmarks woven in so the row keeps a rhythm.
  const logos = clients.filter((c) => c.logo)
  const words = logosOnly ? [] : clients.filter((c) => !c.logo)
  let list = []
  logos.forEach((c, i) => { list.push(c); if (i % 2 === 1 && words.length) list.push(words.shift()) })
  list.push(...words)
  if (items) list = items
  const set = Array.from({ length: reps }, () => list).flat()

  // The list is rendered twice and the offset wraps at the halfway point, so it loops
  // seamlessly and each brand is only on screen once at a time. Movement is a transform
  // (not native scrolling), so it runs the same in every browser.
  const apply = () => {
    const track = trackRef.current
    if (!track) return
    const half = track.scrollWidth / 2
    if (half > 0) offset.current = ((offset.current % half) + half) % half
    track.style.transform = `translate3d(${-offset.current}px,0,0)`
  }

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const speed = (reduce ? 0.035 : 0.05) * (reverse ? -1 : 1) // px per ms
    let raf, last = performance.now()
    const tick = (t) => {
      const dt = Math.min(64, t - last); last = t
      const g = glide.current
      if (g) {
        const k = Math.min(1, (t - g.start) / g.dur)
        const e = 1 - Math.pow(1 - k, 3)
        offset.current = g.from + (g.to - g.from) * e
        if (k >= 1) glide.current = null
      } else if (!drag.current && t > pausedUntil.current) {
        offset.current += dt * speed * (hovering.current ? 0.3 : 1)
      }
      apply()
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    // Horizontal trackpad swipes move the row; vertical scrolling passes through to the page.
    const el = wrapRef.current
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault()
        glide.current = null
        offset.current += e.deltaX
        pausedUntil.current = performance.now() + 2500
      }
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => { cancelAnimationFrame(raf); el.removeEventListener('wheel', onWheel) }
  }, [])

  const go = (d) => {
    const w = wrapRef.current.clientWidth * 0.6
    glide.current = { from: offset.current, to: offset.current + d * w, start: performance.now(), dur: 600 }
    pausedUntil.current = performance.now() + 3000
  }

  const onDown = (e) => {
    glide.current = null
    drag.current = { x: e.clientX, o: offset.current, moved: false, id: e.pointerId }
  }
  const onMove = (e) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) > 5) { d.moved = true; e.currentTarget.setPointerCapture?.(d.id) }
    if (d.moved) offset.current = d.o - dx
  }
  const onUp = () => {
    if (!drag.current) return
    pausedUntil.current = performance.now() + 2500
    const moved = drag.current.moved
    setTimeout(() => { drag.current = null }, 0)
    if (!moved) drag.current = null
  }
  const onClickCapture = (e) => { if (drag.current?.moved) { e.preventDefault(); e.stopPropagation() } }

  return (
    <div className={`lmq2 ${arrows ? '' : 'lmq2--bare'}`} aria-label="Brands we have worked with">
      {arrows && <button type="button" className="lmq2__arrow lmq2__arrow--prev" onClick={() => go(-1)} aria-label="Scroll brands left">←</button>}
      <div
        className="lmq2__scroller"
        ref={wrapRef}
        onMouseEnter={() => { hovering.current = true }}
        onMouseLeave={() => { hovering.current = false }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onClickCapture={onClickCapture}
      >
        <div className="lmq2__track" ref={trackRef}>
          {[...set, ...set].map((c, i) => <Item key={`${c.name}-${i}`} c={c} hidden={i >= list.length} />)}
        </div>
      </div>
      {arrows && <button type="button" className="lmq2__arrow lmq2__arrow--next" onClick={() => go(1)} aria-label="Scroll brands right">→</button>}
    </div>
  )
}

// Two rows of client logos drifting in opposite directions.
export function LogoRows() {
  const logos = clients.filter((c) => c.logo)
  const half = Math.ceil(logos.length / 2)
  return (
    <div className="lmq-rows">
      <LogoRow items={logos.slice(0, half)} arrows={false} reps={3} />
      <LogoRow items={logos.slice(half)} arrows={false} reps={3} reverse />
    </div>
  )
}

export default LogoRow
