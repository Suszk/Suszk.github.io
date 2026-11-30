import { useEffect, lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
// Pages other than Home load on demand, so the first visit downloads less.
const Service = lazy(() => import('./pages/Service.jsx'))
const Work = lazy(() => import('./pages/Work.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const Legal = lazy(() => import('./pages/Legal.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))
const ProjectPage = lazy(() => import('./pages/ProjectPage.jsx'))
const LegacyRedirect = lazy(() => import('./pages/ProjectPage.jsx').then((m) => ({ default: m.LegacyRedirect })))
const About = lazy(() => import('./pages/About.jsx'))
const Services = lazy(() => import('./pages/Services.jsx'))
const FAQ = lazy(() => import('./pages/FAQ.jsx'))
const Article = lazy(() => import('./pages/Insights.jsx'))
const InsightsList = lazy(() => import('./pages/Insights.jsx').then((m) => ({ default: m.InsightsList })))
import { CommandPalette, Toaster } from './components/interactive.jsx'
import { Ambient, Cursor, ScrollProgress } from './components/fx.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  const { pathname } = useLocation()
  return (
    <>
      <ScrollToTop />
      <Ambient />
      <ScrollProgress />
      <Cursor />
      <CommandPalette />
      <Toaster />
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} key={pathname} className="page-enter">
        <Suspense fallback={<div className="route-loading" aria-hidden="true" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/insights" element={<InsightsList />} />
          <Route path="/insights/:slug" element={<Article />} />
          <Route path="/expertise/:slug" element={<Service />} />
          {/* Keep the old WordPress URLs working */}
          <Route path="/:slug" element={<Service />} />
          <Route path="/projects" element={<Work />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<ProjectPage />} />
          <Route path="/case-studies" element={<Navigate to="/work" replace />} />
          <Route path="/case-studies/:slug" element={<LegacyRedirect />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<Legal type="privacy" />} />
          <Route path="/terms-and-conditions" element={<Legal type="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
