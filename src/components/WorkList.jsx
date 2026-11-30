import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Img from './Img.jsx'
import { ProjectModal } from './ProjectCard.jsx'
import { finePointer } from './fx.jsx'

// Index-style project list. On desktop, a preview of the hovered project follows the cursor.
export default function WorkList({ items }) {
  const [active, setActive] = useState(null)
  const [open, setOpen] = useState(null)
  const preview = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!finePointer()) return
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, raf
    const move = (e) => { x = e.clientX; y = e.clientY }
    const loop = () => {
      const dx = x - cx
      cx += dx * 0.12
      cy += (y - cy) * 0.12
      const tilt = Math.max(-10, Math.min(10, dx * 0.06))
      if (preview.current) preview.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(28px, -78%) rotate(${tilt}deg)`
      raf = requestAnimationFrame(loop)
    }
    addEventListener('pointermove', move, { passive: true })
    loop()
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])

  return (
    <div className="work-list" onPointerLeave={() => setActive(null)}>
      <div className="work-list__head" aria-hidden="true">
        <span>No.</span><span>Project</span><span>Discipline · Industry</span><span>Scope</span><span />
      </div>
      {items.map((p, i) => (
        <button
          key={p.title}
          type="button"
          className={`work-row ${active === i ? 'is-active' : ''}`}
          onPointerEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
          onClick={() => (p.detail ? navigate(`/work/${p.slug}`) : setOpen(p))}
          data-cursor={p.detail ? 'View' : 'Open'}
        >
          <span className="work-row__num">{String(i + 1).padStart(2, '0')}</span>
          <span className="work-row__title">
            {p.title}
            {p.detail && <span className="work-row__badge">Full project</span>}
          </span>
          <span className="work-row__industry">{p.discipline} · {p.industry}</span>
          <span className="work-row__scope">{p.services ? p.services.slice(0, 2).join(', ') : p.summary}</span>
          <span className="work-row__arrow" aria-hidden="true">↗</span>
          <span className="work-row__thumb" aria-hidden="true"><Img src={p.image} alt="" label={p.title} cover={p.cover} /></span>
        </button>
      ))}

      <div ref={preview} className={`work-preview ${active !== null ? 'is-on' : ''}`} aria-hidden="true">
        {items.map((p, i) => (
          <div key={p.title} className={`work-preview__item ${i === active ? 'is-active' : ''}`}>
            <Img src={p.image} alt="" label={p.title} cover={p.cover} />
            {p.results && <span className="work-preview__stat">{p.results[0].prefix}{p.results[0].value}{p.results[0].suffix} {p.results[0].label.toLowerCase()}</span>}
          </div>
        ))}
      </div>

      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </div>
  )
}
