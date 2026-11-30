import { Link } from 'react-router-dom'
import usePageTitle from '../usePageTitle.js'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <section className="page-hero">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1 className="page-hero__title">Lost in the <em>den.</em></h1>
        <Link to="/" className="btn btn--accent">Back home</Link>
      </div>
    </section>
  )
}
