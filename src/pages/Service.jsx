import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import { services, projects } from '../data/site.js'
import { serviceDetails } from '../data/serviceDetails.js'
import { CTA } from '../components/Footer.jsx'
import NotFound from './NotFound.jsx'
import usePageTitle from '../usePageTitle.js'
import { Reveal, Tilt, Magnetic } from '../components/fx.jsx'
import Img from '../components/Img.jsx'
import { CalendarDemo, RewriteDemo, WireframeDemo } from '../components/serviceKit.jsx'
import { StepSlider, Makeover, BudgetDemo } from '../components/howItWorks.jsx'

const Stand3D = lazy(() => import('../components/Stand3D.jsx'))
const ProductJourney = lazy(() => import('../components/ProductJourney.jsx'))
const InteriorJourney = lazy(() => import('../components/ProductJourney.jsx').then((m) => ({ default: m.InteriorJourney })))

const demos = {
  budget: { title: 'Plan a budget', sub: 'Move the sliders to see how budget and channel mix change visits and enquiries.', el: <BudgetDemo /> },
  interior: { title: 'From sketch to space', sub: 'Scroll through how we design an office lobby: sketch, rationale, user flow, experience.', pinned: true, Comp: InteriorJourney },
  calendar: { title: 'See a content plan', sub: 'Here’s what a week of content looks like when it’s planned around pillars.', el: <CalendarDemo /> },
  rewrite: { title: 'Hear the difference', sub: 'Same message, rewritten in a clear brand voice.', el: <RewriteDemo /> },
  wireframe: { title: 'From boxes to brand', sub: 'Every page starts as a simple layout, then becomes your website.', el: <WireframeDemo /> },
  journey: {
    title: 'From sketch to shelf',
    sub: 'Scroll through how we design a product: sketch, rationale, user flow, 3D, real.',
    pinned: true,
    Comp: ProductJourney,
  },
  stand: {
    title: 'Walk around a stand',
    sub: 'A live 3D concept stand. This is how clients review designs before we build.',
    el: (
      <Suspense fallback={<div className="stand3d__stage glass stand3d__loading">Loading 3D stand…</div>}>
        <Stand3D />
      </Suspense>
    ),
  },
}

// Which project disciplines relate to each service
const related = {
  'digital-strategy': ['Web', 'Branding'],
  'creative-strategy': ['Branding', 'Print'],
  'website-strategy': ['Web'],
  'interior-design': ['Interiors'],
  'product-design': ['Branding'],
  events: ['Events'],
}

export default function Service() {
  const { slug } = useParams()
  const index = services.findIndex((s) => s.slug === slug)
  const s = services[index]
  const d = serviceDetails[slug]
  usePageTitle(s && d ? s.title : 'Page not found', s ? `${s.short} ${s.intro || ''}` : undefined)
  if (!s || !d) return <NotFound />
  const demo = demos[d.demo]
  const work = projects.filter((p) => p.detail && related[slug]?.includes(p.discipline)).slice(0, 3)
  const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  const head = (tag, h, aside) => (
    <>
      <p className="chapter-tag"><span>{tag}</span></p>
      <h2 className="h2">{h}</h2>
      {aside && <p className="section__aside">{aside}</p>}
    </>
  )

  return (
    <>
      {/* 1 — HERO: what it is, what you get, one action */}
      <section className="page-hero project-hero svc-hero">
        <div className="container">
          <Reveal className="crumbs"><Link to="/services">Services</Link><span aria-hidden="true">/</span><span>0{index + 1}</span></Reveal>
          <div className="project-hero__grid">
            <Reveal as="h1" className="project-hero__title" delay={60} key={s.slug}>{s.title}</Reveal>
            <Reveal className="project-hero__side" delay={140}>
              <p className="svc-promise">{d.promise}</p>
              <p className="project-hero__summary">{d.simple}</p>
              <div className="project-hero__actions">
                <Magnetic><Link to="/contact" className="btn btn--accent">Get a free consultation</Link></Magnetic>
                <button type="button" className="btn btn--glass" onClick={() => jump('how')}>How it works ↓</button>
              </div>
            </Reveal>
          </div>
          <Reveal className="svc-gets" delay={200}>
            <p className="eyebrow">What you get</p>
            <ul>{s.offerings.slice(0, 6).map((o) => <li key={o}>{o}</li>)}</ul>
          </Reveal>
        </div>
      </section>

      {/* 2 — HOW IT WORKS: pinned, advances with scroll */}
      <section id="how" className="section section--tight">
        <div className="container">
          <StepSlider
            steps={d.steps}
            title={head(`${d.steps.length} steps`, <>How it <em>works.</em></>)}
          />
        </div>
      </section>

      {/* 3 — TRY IT */}
      {demo && (
        <section className="section section--tight">
          <div className="container">
            {demo.pinned ? (
              <Suspense fallback={<div className="journey__stage glass stand3d__loading">Loading…</div>}>
                <demo.Comp title={head('Try it', demo.title, demo.sub)} />
              </Suspense>
            ) : (
              <>
                <Reveal className="section__head section__head--row">
                  <div><p className="chapter-tag"><span>Try it</span></p><h2 className="h2">{demo.title}</h2></div>
                  <p className="section__aside">{demo.sub}</p>
                </Reveal>
                <Reveal>{demo.el}</Reveal>
              </>
            )}
          </div>
        </section>
      )}

      {/* 4 — PROOF BY EXAMPLE */}
      {d.makeover && (
        <section className="section section--tight">
          <div className="container">
            <Reveal className="section__head section__head--row">
              <div><p className="chapter-tag"><span>Before → after</span></p><h2 className="h2">{d.makeover === 'website' ? <>A weak website, <em>fixed.</em></> : d.makeover === 'funnel' ? <>A leaky funnel, <em>fixed.</em></> : <>A weak post, <em>fixed.</em></>}</h2></div>
              <p className="section__aside">{d.makeover === 'content' ? 'Same product, rewritten. The text scores are calculated live.' : 'What we found, what we changed, and what it did to the numbers.'}</p>
            </Reveal>
            <Reveal><Makeover type={d.makeover} /></Reveal>
          </div>
        </section>
      )}

      {/* 5 — REAL WORK */}
      {d.showWork !== false && (work.length > 0 || s.gallery) && (
        <section className="section section--tight">
          <div className="container">
            <Reveal className="section__head section__head--row">
              <div><p className="chapter-tag"><span>Our work</span></p><h2 className="h2">Done for real clients.</h2></div>
              <Magnetic><Link to="/work" className="btn btn--glass">All work →</Link></Magnetic>
            </Reveal>
            {work.length > 0 ? (
              <div className="related-grid">
                {work.map((p, i) => (
                  <Reveal key={p.slug} delay={i * 90}>
                    <Tilt as={Link} to={`/work/${p.slug}`} className="related-card glass" data-cursor="View">
                      <Img src={p.image} alt={p.title} label={p.title} cover={p.cover} />
                      <span className="related-card__meta"><strong>{p.title}</strong><small>{p.discipline} · {p.industry}</small></span>
                    </Tilt>
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="svc-gallery">
                {s.gallery.slice(0, 4).map((src, i) => (
                  <Reveal key={src} delay={(i % 2) * 100}>
                    <Tilt max={4} className="svc-gallery__item glass"><Img src={src} alt={`${s.title} project ${i + 1}`} /></Tilt>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      <CTA />
    </>
  )
}
