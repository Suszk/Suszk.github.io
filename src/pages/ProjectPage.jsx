import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, Navigate, useParams } from 'react-router-dom'
import { projects, legacySlugs } from '../data/site.js'
import Img from '../components/Img.jsx'
import { CTA } from '../components/Footer.jsx'
import { Reveal, Tilt, Counter, Magnetic } from '../components/fx.jsx'
import NotFound from './NotFound.jsx'
import usePageTitle from '../usePageTitle.js'
import useInViewVideo from '../useInViewVideo.js'

const isVideo = (src) => /\.mp4$/i.test(src || '')
const shapeOf = (src) => (/-tall\./.test(src) ? 'is-tall' : /-sq\./.test(src) ? 'is-sq' : '')

// Short silent clip from the project, played only while on screen.
function ChapterVideo({ src, label }) {
  const ref = useInViewVideo()
  return (
    <video ref={ref} className="project-ch__video" src={src} poster={src.replace(/\.mp4$/i, '.jpg')}
      muted loop playsInline preload="none" aria-label={label} />
  )
}

const detailed = projects.filter((p) => p.detail)

/* Full-screen image viewer: arrows, keyboard, counter */
export function Lightbox({ images, index, onClose, title }) {
  const [at, setAt] = useState(index)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setAt((n) => (n + 1) % images.length)
      if (e.key === 'ArrowLeft') setAt((n) => (n - 1 + images.length) % images.length)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [images.length, onClose])
  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${title} images`} onClick={onClose}>
      <div className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
        <Img key={images[at]} src={images[at]} alt={`${title} — image ${at + 1}`} className="lightbox__img" />
      </div>
      <button type="button" className="lightbox__close" onClick={onClose} aria-label="Close">✕</button>
      {images.length > 1 && (
        <>
          <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); setAt((n) => (n - 1 + images.length) % images.length) }} aria-label="Previous image">←</button>
          <button type="button" className="lightbox__nav lightbox__nav--next" onClick={(e) => { e.stopPropagation(); setAt((n) => (n + 1) % images.length) }} aria-label="Next image">→</button>
        </>
      )}
      <span className="lightbox__count">{at + 1} / {images.length} · use ← → to browse</span>
    </div>,
    document.body,
  )
}

/* Big showcase card used on Home and Work */
export function FeaturedProject({ project, index }) {
  return (
    <Tilt as={Link} to={`/work/${project.slug}`} max={4} className="feature-card glass" data-cursor="View">
      <div className="feature-card__media"><Img src={project.image} alt={project.title} label={project.title} cover={project.cover} /></div>
      <div className="feature-card__body">
        <div className="feature-card__top">
          <span className="feature-card__num">{String(index + 1).padStart(2, '0')}</span>
          <span className="tag">{project.discipline}</span>
        </div>
        <h3 className="feature-card__title">{project.title}</h3>
        <p className="feature-card__summary">{project.summary}</p>
        {(project.results || project.facts) && (
          <div className="feature-card__stats">
            {(project.results || project.facts).slice(0, 2).map((r, k) => (
              <div key={r.label}>
                <strong className={k === 0 ? 'hl-num' : ''}><Counter {...r} /></strong>
                <span>{r.label}</span>
              </div>
            ))}
          </div>
        )}
        <span className="feature-card__link">View project <span aria-hidden="true">→</span></span>
      </div>
    </Tilt>
  )
}

/* Sticky call-to-action bar that appears once the hero is out of view */
export function StickyCTA({ title, text }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(scrollY > innerHeight * 0.9 && scrollY < document.documentElement.scrollHeight - innerHeight * 1.8)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return (
    <div className={`sticky-cta glass ${show ? 'is-on' : ''}`} role="complementary" aria-label="Start a project">
      <span className="sticky-cta__text"><span className="live-dot" /> {text || <>Like <strong>{title}</strong>? Let’s build yours.</>}</span>
      <div className="sticky-cta__actions">
        <Link to="/work" className="btn btn--glass btn--sm">More work</Link>
        <Link to="/contact" className="btn btn--accent btn--sm">Start a project →</Link>
      </div>
    </div>
  )
}

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0])
  const key = ids.join('|')
  useEffect(() => {
    const list = key.split('|')
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-35% 0px -55% 0px' })
    list.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [key])
  return active
}

export function LegacyRedirect() {
  const { slug } = useParams()
  return <Navigate to={legacySlugs[slug] ? `/work/${legacySlugs[slug]}` : '/work'} replace />
}

export default function ProjectPage() {
  const { slug } = useParams()
  const p = projects.find((x) => x.slug === slug && x.detail)
  usePageTitle(p ? `${p.title} — Work` : undefined, p?.summary)
  const chapters = p ? p.chapters.map((c, i) => ({ id: `ch-${i + 1}`, label: c.eyebrow })) : []
  const active = useScrollSpy(chapters.map((c) => c.id))
  const [box, setBox] = useState(null)

  if (!p) return <NotFound />

  const allImages = [p.image, ...p.chapters.flatMap((c) => c.images), ...(p.gallery || [])].filter((v, i, a) => v && !isVideo(v) && a.indexOf(v) === i)
  const open = (src) => setBox(Math.max(0, allImages.indexOf(src)))
  const i = detailed.indexOf(p)
  const next = detailed[(i + 1) % detailed.length]
  const prev = detailed[(i - 1 + detailed.length) % detailed.length]
  const numbers = p.results || p.facts
  const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <>
      {/* HERO — Z pattern: title top-left, action top-right */}
      <section className="page-hero project-hero">
        <div className="container">
          <Reveal className="crumbs">
            <Link to="/work">Work</Link><span aria-hidden="true">/</span><span>{p.discipline}</span>
          </Reveal>
          <div className="project-hero__grid">
            <Reveal as="h1" className="project-hero__title" delay={60} key={p.slug}>{p.title}</Reveal>
            <Reveal className="project-hero__side" delay={140}>
              <p className="project-hero__summary">{p.summary}</p>
              <div className="project-hero__actions">
                <Magnetic><Link to="/contact" className="btn btn--accent">Start a project like this</Link></Magnetic>
                <button type="button" className="btn btn--glass" onClick={() => jump('ch-1')}>Read the story ↓</button>
                {p.behance && <a href={p.behance} target="_blank" rel="noopener noreferrer" className="btn btn--glass btn--behance">View on Behance ↗</a>}
              </div>
            </Reveal>
          </div>
          <Reveal className="project-meta" delay={200}>
            <div><span>Industry</span><strong>{p.industry}</strong></div>
            <div><span>Discipline</span><strong>{p.discipline}</strong></div>
            <div><span>Deliverables</span><strong>{p.services.length}</strong></div>
            <div><span>{p.behance ? 'Full case' : 'Images'}</span><strong>{p.behance ? <a href={p.behance} target="_blank" rel="noopener noreferrer">Behance ↗</a> : allImages.length}</strong></div>
          </Reveal>
        </div>
      </section>

      <div className="container">
        <Reveal className="project-cover glass">
          <button type="button" className="zoomable" onClick={() => open(p.image)} aria-label="Enlarge image" data-cursor="Zoom">
            <Img src={p.image} alt={p.title} label={p.title} cover={p.cover} />
          </button>
        </Reveal>
      </div>

      {/* NUMBERS */}
      {numbers && (
        <section className="section section--tight">
          <div className={`container stats ${numbers.length === 3 ? 'stats--3' : ''} ${numbers.length === 2 ? 'stats--2' : ''}`}>
            {numbers.map((n, k) => (
              <Reveal key={n.label} delay={k * 90}>
                <Tilt max={8} className="stat glass">
                  <strong className={k === 0 ? 'hl-num' : ''}><Counter {...n} /></strong>
                  <span>{n.label}</span>
                  {p.results && <small>Reported by the client</small>}
                </Tilt>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* QUICK SCAN — F pattern */}
      <section className="section section--tight">
        <div className="container scan">
          <Reveal className="scan__brief glass">
            <p className="eyebrow">The brief</p>
            <p className="scan__lead">{p.intro.split('. ')[0]}.</p>
            <p className="scan__rest">{p.intro.split('. ').slice(1).join('. ')}</p>
          </Reveal>
          <Reveal className="scan__list glass" delay={100}>
            <p className="eyebrow">What we delivered</p>
            <ul className="checks">{p.services.map((s) => <li key={s}>{s}</li>)}</ul>
            <Link to="/contact" className="text-cta">Need these too? Let’s talk →</Link>
          </Reveal>
        </div>
      </section>

      {/* CHAPTER INDEX */}
      <div className="chapter-index">
        <div className="container">
          <nav className="chapter-index__bar glass" aria-label="Project sections">
            {chapters.map((c, k) => (
              <button key={c.id} type="button" className={active === c.id ? 'is-active' : ''} onClick={() => jump(c.id)}>
                <span>{String(k + 1).padStart(2, '0')}</span>{c.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* CHAPTERS */}
      {p.chapters.map((c, k) => (
        <section key={c.heading} id={`ch-${k + 1}`} className={`section section--tight project-ch ${k % 2 ? 'project-ch--flip' : ''}`}>
          <div className="container project-ch__grid">
            <Reveal className="project-ch__text">
              <p className="chapter-tag"><span>{String(k + 1).padStart(2, '0')}</span>{c.eyebrow}</p>
              <h2 className="h2">{c.heading}</h2>
              <p className="project-ch__lead">{c.lead}</p>
              <ul className="checks">{c.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            </Reveal>
            {c.images.length > 0 ? (
              <div className={`project-ch__media project-ch__media--${Math.min(c.images.length, 2)}`}>
                {c.images.map((src, n) => (
                  <Reveal key={src} delay={n * 120}>
                    <Tilt max={4} className={`project-ch__img glass ${shapeOf(src)}`}>
                      {isVideo(src) ? (
                        <ChapterVideo src={src} label={`${p.title} — ${c.eyebrow} video`} />
                      ) : (
                        <button type="button" className="zoomable" onClick={() => open(src)} aria-label="Enlarge image" data-cursor="Zoom">
                          <Img src={src} alt={`${p.title} — ${c.eyebrow}`} label={c.eyebrow} cover={p.cover} />
                        </button>
                      )}
                    </Tilt>
                  </Reveal>
                ))}
              </div>
            ) : (
              <Reveal className="project-ch__note glass">
                <p className="eyebrow">Want to see it?</p>
                {p.behance ? (
                  <>
                    <p>The full visuals for this part live on our Behance board.</p>
                    <a href={p.behance} target="_blank" rel="noopener noreferrer" className="btn btn--accent btn--sm">View on Behance ↗</a>
                  </>
                ) : (
                  <>
                    <p>Full project visuals are available on request.</p>
                    <Link to="/contact" className="btn btn--accent btn--sm">Request the portfolio</Link>
                  </>
                )}
              </Reveal>
            )}
          </div>

          {k === 1 && (
            <div className="container">
              <Reveal className="mid-cta glass">
                <div>
                  <strong>Planning something similar?</strong>
                  <span>Tell us about it — we reply within one working day.</span>
                </div>
                <div className="mid-cta__actions">
                  <Magnetic><Link to="/contact" className="btn btn--accent">Start a project</Link></Magnetic>
                  <Link to="/services" className="btn btn--glass">See services</Link>
                </div>
              </Reveal>
            </div>
          )}
        </section>
      ))}

      {/* GALLERY */}
      {p.behance && (
        <section className="section section--tight">
          <div className="container">
            <Reveal className="behance-band">
              <div>
                <p className="eyebrow">Full case board</p>
                <h3>See every board, mockup and film for {p.title} on Behance.</h3>
              </div>
              <Magnetic><a href={p.behance} target="_blank" rel="noopener noreferrer" className="btn btn--accent">Open on Behance ↗</a></Magnetic>
            </Reveal>
          </div>
        </section>
      )}

      {p.gallery?.length > 0 && (
        <section className="section section--tight">
          <div className="container">
            <Reveal className="section__head section__head--row">
              <div><p className="eyebrow">More from the project</p><h2 className="h2">Gallery.</h2></div>
              <p className="section__aside">Click any image to view it full screen.</p>
            </Reveal>
            <div className="gallery-grid">
              {p.gallery.map((src, n) => (
                <Reveal key={src} delay={(n % 3) * 90}>
                  <Tilt max={4} className="gallery-grid__item glass">
                    <button type="button" className="zoomable" onClick={() => open(src)} aria-label="Enlarge image" data-cursor="Zoom">
                      <Img src={src} alt={`${p.title} gallery ${n + 1}`} label={p.title} cover={p.cover} />
                    </button>
                  </Tilt>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PREV / NEXT */}
      <section className="section section--tight">
        <div className="container pager">
          <Link to={`/work/${prev.slug}`} className="pager__link glass" data-cursor="Prev">
            <span className="eyebrow">← Previous</span><strong>{prev.title}</strong>
          </Link>
          <Link to={`/work/${next.slug}`} className="pager__link pager__link--next glass" data-cursor="Next">
            <span className="eyebrow">Next project →</span><strong>{next.title}</strong>
          </Link>
        </div>
      </section>

      <CTA />

      {box !== null && <Lightbox images={allImages} index={box} title={p.title} onClose={() => setBox(null)} />}
    </>
  )
}
