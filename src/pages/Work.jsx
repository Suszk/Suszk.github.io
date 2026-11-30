import { useState } from 'react'
import { Link } from 'react-router-dom'
import { projects, projectCategories } from '../data/site.js'
import ProjectCard from '../components/ProjectCard.jsx'
import WorkList from '../components/WorkList.jsx'
import { FeaturedProject } from './ProjectPage.jsx'
import { CTA } from '../components/Footer.jsx'
import { Reveal, Magnetic } from '../components/fx.jsx'
import usePageTitle from '../usePageTitle.js'

export default function Work() {
  usePageTitle('Work', 'Branding, websites, packaging, 3D and exhibition stands for NAFFCO, Kamira, Metachip, Lucky Bay, Parfums Parour and more. Explore every Denvibes project.')
  const [filter, setFilter] = useState('All')
  const [view, setView] = useState('list')
  const shown = filter === 'All' ? projects : projects.filter((p) => p.discipline === filter)
  const featured = projects.filter((p) => p.featured)

  return (
    <>
      <section className="page-hero page-hero--work">
        <div className="container">
          <div className="project-hero__grid">
            <div>
              <Reveal><p className="chapter-tag"><span>{String(projects.length).padStart(2, '0')}</span>Projects</p></Reveal>
              <Reveal as="h1" className="page-hero__title" delay={80}>Work that speaks <em>for itself.</em></Reveal>
            </div>
            <Reveal className="project-hero__side" delay={140}>
              <p className="project-hero__summary">Brand identities, company profiles, exhibitions, interiors and websites — each with the story behind it.</p>
              <div className="project-hero__actions">
                <Magnetic><Link to="/contact" className="btn btn--accent">Start your project</Link></Magnetic>
                <a href="#all-work" className="btn btn--glass" onClick={(e) => { e.preventDefault(); document.getElementById('all-work')?.scrollIntoView({ behavior: 'smooth' }) }}>Browse all ↓</a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Reveal className="index-head index-head--top">
            <h2 className="h2">Featured, <em>in depth.</em></h2>
            <p className="muted">Open any project for the full story, process and gallery.</p>
          </Reveal>
          <div className="feature-list">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 80}><FeaturedProject project={p} index={i} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="all-work" className="section section--tight chapter">
        <div className="container">
          <Reveal className="index-head index-head--top">
            <h2 className="h2">All projects.</h2>
          </Reveal>
          <Reveal className="work-toolbar">
            <div className="filters glass" role="tablist" aria-label="Filter projects by discipline">
              {projectCategories.map((c) => (
                <button key={c} type="button" role="tab" aria-selected={filter === c} className={filter === c ? 'is-active' : ''} onClick={() => setFilter(c)}>
                  {c}<sup>{c === 'All' ? projects.length : projects.filter((p) => p.discipline === c).length}</sup>
                </button>
              ))}
            </div>
            <div className="view-toggle glass" role="group" aria-label="Layout">
              <button type="button" className={view === 'list' ? 'is-active' : ''} aria-pressed={view === 'list'} onClick={() => setView('list')}>List</button>
              <button type="button" className={view === 'grid' ? 'is-active' : ''} aria-pressed={view === 'grid'} onClick={() => setView('grid')}>Grid</button>
            </div>
          </Reveal>
          <div className="work-results" key={filter + view}>
            {view === 'list' ? (
              <Reveal><WorkList items={shown} /></Reveal>
            ) : (
              <div className="work-grid work-grid--page">
                {shown.map((p, i) => (
                  <Reveal key={p.title} delay={(i % 2) * 100}>
                    <ProjectCard project={p} index={projects.indexOf(p)} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="container">
        <Reveal className="behance-band">
          <div>
            <p className="eyebrow">Behance</p>
            <h3>Every case board, mockup and film in full.</h3>
          </div>
          <Magnetic><a href="https://www.behance.net/denvibesagency" target="_blank" rel="noopener noreferrer" className="btn btn--accent">Follow us on Behance ↗</a></Magnetic>
        </Reveal>
      </div>

      <CTA />
    </>
  )
}
