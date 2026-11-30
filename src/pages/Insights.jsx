import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { articles } from '../data/articles.js'
import { CTA } from '../components/Footer.jsx'
import { Reveal, Tilt, Magnetic } from '../components/fx.jsx'
import { PageIntro, toast } from '../components/interactive.jsx'
import NotFound from './NotFound.jsx'
import usePageTitle from '../usePageTitle.js'

/* Abstract cover art — no stock images needed */
export function Cover({ article, large = false }) {
  const { glyph, tone } = article.cover
  return (
    <div className={`cover cover--${tone} ${large ? 'cover--lg' : ''}`} aria-hidden="true">
      <span className="cover__orb cover__orb--a" />
      <span className="cover__orb cover__orb--b" />
      <span className="cover__grid" />
      <span className="cover__glyph">{glyph}</span>
      <span className="cover__cat">{article.category}</span>
    </div>
  )
}

export function ArticleCard({ article, index, featured = false }) {
  return (
    <Tilt as={Link} to={`/insights/${article.slug}`} max={featured ? 3 : 6} className={`post-card glass ${featured ? 'post-card--featured' : ''}`} data-cursor="Read">
      <Cover article={article} large={featured} />
      <div className="post-card__body">
        <div className="post-card__meta">
          <span>{String(index + 1).padStart(2, '0')}</span>
          <span>{article.category}</span>
          <span>{article.readTime} min read</span>
        </div>
        <h3 className="post-card__title">{article.title}</h3>
        <p className="post-card__dek">{article.dek}</p>
        <span className="post-card__link">Read article <span aria-hidden="true">→</span></span>
      </div>
    </Tilt>
  )
}

export function InsightsList() {
  usePageTitle('Insights', 'Short, practical reads on branding, AI, video, packaging and exhibition design from the Denvibes team. Two to three minutes each.')
  const cats = ['All', ...new Set(articles.map((a) => a.category))]
  const [cat, setCat] = useState('All')
  const shown = cat === 'All' ? articles : articles.filter((a) => a.category === cat)
  return (
    <>
      <PageIntro tag={['✦', 'Insights']} title={<>Ideas worth <em>stealing.</em></>} lead="Research-backed articles on the shifts shaping brands, events and the people they reach." />
      <section className="section section--tight">
        <div className="container">
          <Reveal className="filters glass insights-filters" role="tablist" aria-label="Filter articles">
            {cats.map((c) => (
              <button key={c} type="button" role="tab" aria-selected={cat === c} className={cat === c ? 'is-active' : ''} onClick={() => setCat(c)}>{c}</button>
            ))}
          </Reveal>
          <h2 className="sr-only">{cat === 'All' ? 'All articles' : `${cat} articles`}</h2>
          <div className="post-grid" key={cat}>
            {shown.map((a, i) => (
              <Reveal key={a.slug} delay={i * 90} className={i === 0 && cat === 'All' ? 'post-grid__featured' : ''}>
                <ArticleCard article={a} index={articles.indexOf(a)} featured={i === 0 && cat === 'All'} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}

function useActiveSection(key) {
  const ids = key ? key.split('|') : []
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const ids = key ? key.split('|') : []
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-30% 0px -60% 0px' },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [key])
  return active
}

function useReadProgress(ref) {
  const [p, setP] = useState(0)
  useEffect(() => {
    let raf
    const update = () => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      setP(Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight * 0.6))))
    }
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', on, { passive: true })
    return () => { removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [ref])
  return p
}


export default function Article() {
  const { slug } = useParams()
  const i = articles.findIndex((a) => a.slug === slug)
  const a = articles[i]
  usePageTitle(a?.title, a?.dek)
  const active = useActiveSection(a ? a.sections.map((s) => s.id).join('|') : '')
  const [size, setSize] = useState(1)
  const bodyRef = useRef(null)
  const progress = useReadProgress(bodyRef)

  if (!a) return <NotFound />
  const related = articles.filter((x) => x.slug !== a.slug)

  const copyLink = async () => {
    try { await navigator.clipboard.writeText(window.location.href); toast('Link copied') }
    catch { toast('Copy the link from the address bar') }
  }
  const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <>
      <section className="page-hero article-hero">
        <div className="container">
          <Reveal><Link to="/insights" className="back-link">← All insights</Link></Reveal>
          <Reveal className="article-hero__meta" delay={40}>
            <span className="tag">{a.category}</span><span>{a.date}</span><span>{a.readTime} min read</span>
          </Reveal>
          <Reveal as="h1" className="article-hero__title" delay={80} key={a.slug}>{a.title}</Reveal>
          <Reveal as="p" className="article-hero__dek" delay={140}>{a.dek}</Reveal>
        </div>
      </section>

      <div className="container">
        <Reveal className="article-cover glass"><Cover article={a} large /></Reveal>
      </div>

      <section className="section section--tight">
        <div className="container article-stats">
          {a.stats.map((s, n) => (
            <Reveal key={s.label} delay={n * 90}>
              <Tilt max={8} className="stat glass">
                <strong className={n === 0 ? 'hl-num' : ''}>{s.value}</strong>
                <small>{s.label}</small>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--tight">
        <div className="container article-layout">
          <aside className="toc glass" aria-label="In this article">
            <div className="toc__top">
              <span>In this article</span>
              <span className="toc__pct">{Math.round(progress * 100)}%</span>
            </div>
            <div className="toc__bar"><span style={{ transform: `scaleX(${progress})` }} /></div>
            <ol>
              {a.sections.map((s, n) => (
                <li key={s.id}>
                  <button type="button" className={active === s.id ? 'is-active' : ''} onClick={() => jump(s.id)}>
                    <span>{String(n + 1).padStart(2, '0')}</span>{s.heading}
                  </button>
                </li>
              ))}
            </ol>
            <div className="toc__tools">
              <div className="toc__size" role="group" aria-label="Text size">
                <button type="button" onClick={() => setSize((v) => Math.max(0.9, +(v - 0.1).toFixed(1)))} aria-label="Smaller text">A−</button>
                <button type="button" onClick={() => setSize((v) => Math.min(1.3, +(v + 0.1).toFixed(1)))} aria-label="Larger text">A+</button>
              </div>
              <button type="button" className="copy-btn" onClick={copyLink}>Copy link</button>
            </div>
          </aside>

          <article className="prose" ref={bodyRef} style={{ '--prose-scale': size }}>
            <div className="takeaways glass">
              <p className="takeaways__label">Key takeaways</p>
              <ul>{a.takeaways.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>

            {a.sections.map((s) => (
              <section key={s.id} id={s.id} className="prose__section">
                <h2>{s.heading}</h2>
                {s.key && <p className="keypoint"><span>Key point</span>{s.key}</p>}
                {s.body?.map((p, n) => <p key={n}>{p}</p>)}
                {s.list && (
                  <ol className="prose__list">
                    {s.list.map(([t, d], n) => (
                      <li key={t}>
                        <span className="prose__list-num">{String(n + 1).padStart(2, '0')}</span>
                        <div><strong>{t}</strong><p>{d}</p></div>
                      </li>
                    ))}
                  </ol>
                )}
              </section>
            ))}

            <div className="sources">
              <p className="takeaways__label">Sources</p>
              <ol>
                {a.sources.map((s) => (
                  <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.title} <span aria-hidden="true">↗</span></a></li>
                ))}
              </ol>
            </div>

            <div className="article-cta glass">
              <div>
                <strong>Want this working for your brand?</strong>
                <span className="muted">Talk to the Denvibes team about strategy, events or digital.</span>
              </div>
              <Magnetic><Link to="/contact" className="btn btn--accent">Start a conversation</Link></Magnetic>
            </div>
          </article>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Reveal className="section__head"><p className="chapter-tag"><span>→</span>Keep reading</p><h2 className="h2">More <em>insights.</em></h2></Reveal>
          <div className="post-grid post-grid--2">
            {related.map((r) => (
              <Reveal key={r.slug}><ArticleCard article={r} index={articles.indexOf(r)} /></Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}
