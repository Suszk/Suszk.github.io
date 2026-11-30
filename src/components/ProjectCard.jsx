import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import Img from './Img.jsx'
import { Tilt, Counter } from './fx.jsx'

export function ProjectModal({ project, onClose }) {
  const shots = project.gallery?.length ? project.gallery : [project.image]
  const [at, setAt] = useState(0)
  const go = (d) => setAt((n) => (n + d + shots.length) % shots.length)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setAt((n) => (n + 1) % shots.length)
      if (e.key === 'ArrowLeft') setAt((n) => (n - 1 + shots.length) % shots.length)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose, shots.length])

  return createPortal(
    <div className="modal" role="dialog" aria-modal="true" aria-label={project.title} onClick={onClose}>
      <div className="modal__panel glass" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close">✕</button>
        <div className="modal__media">
          {shots.map((src, n) => (
            <div key={src + n} className={`modal__shot ${n === at ? 'is-on' : ''}`}>
              <Img src={src} alt={`${project.title} — image ${n + 1}`} className="modal__img" label={project.title} cover={project.cover} />
            </div>
          ))}
          {shots.length > 1 && (
            <>
              <button type="button" className="modal__nav modal__nav--prev" onClick={() => go(-1)} aria-label="Previous image">←</button>
              <button type="button" className="modal__nav modal__nav--next" onClick={() => go(1)} aria-label="Next image">→</button>
              <div className="modal__thumbs">
                {shots.map((src, n) => (
                  <button key={src + n} type="button" className={n === at ? 'is-on' : ''} onClick={() => setAt(n)} aria-label={`Show image ${n + 1}`}>
                    <Img src={src} alt="" label="" />
                  </button>
                ))}
              </div>
              <span className="modal__count">{String(at + 1).padStart(2, '0')} / {String(shots.length).padStart(2, '0')}</span>
            </>
          )}
        </div>
        <div className="modal__body">
          <p className="eyebrow">{project.industry}</p>
          <h2 className="h2">{project.title}</h2>
          <p className="lead muted">{project.summary}</p>
          {project.services && (
            <ul className="pill-list pill-list--sm">{project.services.map((s) => <li key={s}>{s}</li>)}</ul>
          )}
          {project.results && (
            <div className="modal__results">
              {project.results.map((r, k) => (
                <div key={r.label} className="stat glass">
                  <strong className={k === 0 ? 'hl-num' : ''}><Counter {...r} /></strong>
                  <span className="muted">{r.label}</span>
                </div>
              ))}
            </div>
          )}
          <div className="modal__actions">
            {project.detail && <Link to={`/work/${project.slug}`} className="btn btn--accent" onClick={onClose}>View full project</Link>}
            <Link to="/contact" className={`btn ${project.detail ? 'btn--glass' : 'btn--accent'}`} onClick={onClose}>Start a project like this</Link>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default function ProjectCard({ project, index = 0 }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Tilt
        as={project.detail ? Link : 'button'}
        {...(project.detail ? { to: `/work/${project.slug}` } : { type: 'button', onClick: () => setOpen(true) })}
        className="work-card glass"
        data-cursor="View"
      >
        <span className="work-card__index">{String(index + 1).padStart(2, '0')}</span>
        <Img src={project.image} alt={project.title} className="work-card__img" label={project.title} cover={project.cover} />
        <span className="work-card__meta">
          <span className="work-card__title">{project.title}</span>
          <span className="tag">{project.discipline}</span>
        </span>
        {project.results && (
          <span className="work-card__result">
            <strong>{project.results[0].prefix}{project.results[0].value}{project.results[0].suffix}</strong> {project.results[0].label.toLowerCase()}
          </span>
        )}
      </Tilt>
      {open && <ProjectModal project={project} onClose={() => setOpen(false)} />}
    </>
  )
}
