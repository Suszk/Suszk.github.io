import { useEffect } from 'react'

const DEFAULT_DESC = 'Denvibes is a creative and strategy agency in the UAE: digital marketing, branding, websites, interior and product design, and events.'

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el) }
  el.setAttribute('content', value)
}

// Sets the browser title plus the search/social description for each page.
export default function usePageTitle(title, description) {
  useEffect(() => {
    const t = title ? `${title} | Denvibes Creative Agency` : 'Denvibes | Creative & Strategy Agency in the UAE'
    const d = (description || DEFAULT_DESC).replace(/\s+/g, ' ').trim().slice(0, 158)
    document.title = t
    setMeta('name', 'description', d)
    setMeta('property', 'og:title', t)
    setMeta('property', 'og:description', d)
    setMeta('property', 'og:url', window.location.href.split('#')[0])
  }, [title, description])
}
