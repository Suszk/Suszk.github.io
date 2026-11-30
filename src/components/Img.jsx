import { useState } from 'react'

// Image with a graceful branded fallback if the file is missing or blocked.
// Pass `cover` ({ bg, fg, mark }) to show a typographic brand cover instead of a plain placeholder.
export default function Img({ src, alt, className = '', label, cover }) {
  const [failed, setFailed] = useState(!src)
  if (failed) {
    if (cover) {
      return (
        <div className={`img-fallback img-cover ${className}`} role="img" aria-label={alt} style={{ background: cover.bg, color: cover.fg }}>
          <span className="img-cover__mark">{cover.mark}</span>
          {label && label !== cover.mark && <span className="img-cover__label">{label}</span>}
        </div>
      )
    }
    return (
      <div className={`img-fallback ${className}`} role="img" aria-label={alt}>
        <span>{label ?? alt}</span>
      </div>
    )
  }
  return <img src={src} alt={alt} className={className} loading="lazy" onError={() => setFailed(true)} />
}
