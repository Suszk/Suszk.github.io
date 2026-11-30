import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { services } from '../data/site.js'
import Logo from './Logo.jsx'
import { openPalette } from './interactive.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false) // desktop services dropdown
  const [subOpen, setSubOpen] = useState(false) // mobile services list
  const [activeSvc, setActiveSvc] = useState(0) // service whose sub-items show in the dropdown
  const [mobileSvc, setMobileSvc] = useState(null) // mobile: which service is expanded
  const closeTimer = useRef(null)
  const { pathname } = useLocation()
  useEffect(() => { setMenu(false); setOpen(false) }, [pathname])
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  const show = () => { clearTimeout(closeTimer.current); setMenu(true) }
  const hide = () => { clearTimeout(closeTimer.current); closeTimer.current = setTimeout(() => setMenu(false), 260) }
  const onServices = pathname.startsWith('/services') || pathname.startsWith('/expertise')
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container header__inner">
        <Link to="/" className="logo" aria-label="Denvibes home">
          <Logo />
        </Link>

        <nav className="nav" aria-label="Main">
          <NavLink to="/about">About</NavLink>
          <div className={`nav__drop ${menu ? 'is-open' : ''}`} onMouseEnter={show} onMouseLeave={hide}>
            <button
              type="button"
              className={`nav__drop-btn ${onServices ? 'active' : ''}`}
              aria-expanded={menu}
              aria-controls="services-menu"
              onClick={() => setMenu((m) => !m)}
              onFocus={show}
            >
              Services <span className="nav__chev" aria-hidden="true">▾</span>
            </button>
            <div className="mega mega--sub" id="services-menu" role="menu">
              <div className="mega__list">
                {services.map((s, i) => (
                  <NavLink
                    key={s.slug}
                    to={`/expertise/${s.slug}`}
                    className={`mega__item ${activeSvc === i ? 'is-hot' : ''}`}
                    role="menuitem"
                    onMouseEnter={() => setActiveSvc(i)}
                    onFocus={() => setActiveSvc(i)}
                  >
                    <span className="mega__num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="mega__text"><strong>{s.title}</strong></span>
                    <span className="mega__arrow" aria-hidden="true">›</span>
                  </NavLink>
                ))}
              </div>
              <div className="mega__panel" key={activeSvc}>
                <p className="mega__eyebrow">{services[activeSvc].title}</p>
                <p className="mega__lead">{services[activeSvc].short}</p>
                <ul className="mega__subs">
                  {(services[activeSvc].offerings || []).slice(0, 8).map((o) => (
                    <li key={o}><Link to={`/expertise/${services[activeSvc].slug}`}>{o}</Link></li>
                  ))}
                </ul>
                <div className="mega__panel-foot">
                  <Link to={`/expertise/${services[activeSvc].slug}`} className="mega__cta">Explore {services[activeSvc].title} →</Link>
                  <Link to="/services" className="mega__all">All services</Link>
                </div>
              </div>
            </div>
          </div>
          <NavLink to="/work">Work</NavLink>
          <NavLink to="/insights">Insights</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <div className="header__right">
          <button type="button" className="search-btn" onClick={openPalette} aria-label="Search (Ctrl or Cmd + K)">
            <span aria-hidden="true">⌕</span><kbd>⌘K</kbd>
          </button>
          <Link to="/contact" className="btn btn--accent header__cta">Let’s vibe?</Link>
        </div>

        <button
          type="button"
          className="burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span />
        </button>
      </div>

      <div className="mobile-menu" onClick={(e) => e.target.closest('a') && setOpen(false)}>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <div className={`mobile-menu__group ${subOpen ? 'is-open' : ''}`}>
          <button type="button" className="mobile-menu__toggle" aria-expanded={subOpen} onClick={() => setSubOpen((v) => !v)}>
            Services <span aria-hidden="true">{subOpen ? '−' : '+'}</span>
          </button>
          <div className="mobile-menu__sub">
            <NavLink to="/services" end>All services</NavLink>
            {services.map((s, i) => (
              <div key={s.slug} className={`mobile-svc ${mobileSvc === i ? 'is-open' : ''}`}>
                <div className="mobile-svc__row">
                  <NavLink to={`/expertise/${s.slug}`}>{s.title}</NavLink>
                  <button type="button" aria-label={`Show ${s.title} services`} aria-expanded={mobileSvc === i} onClick={() => setMobileSvc((v) => (v === i ? null : i))}>{mobileSvc === i ? '−' : '+'}</button>
                </div>
                <div className="mobile-svc__items">
                  {(s.offerings || []).slice(0, 8).map((o) => <Link key={o} to={`/expertise/${s.slug}`}>{o}</Link>)}
                </div>
              </div>
            ))}
          </div>
        </div>
        <NavLink to="/work">Work</NavLink>
        <NavLink to="/insights">Insights</NavLink>
        <NavLink to="/faq">FAQ</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <button type="button" className="mobile-menu__search" onClick={() => { setOpen(false); openPalette() }}>⌕ Search the site</button>
      </div>
    </header>
  )
}
