import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import useInViewVideo from '../useInViewVideo.js'

const SRC = `${import.meta.env.BASE_URL}media/showreel.mp4`
const POSTER = `${import.meta.env.BASE_URL}media/showreel-poster.jpg`
const PREVIEW = `${import.meta.env.BASE_URL}media/showreel-preview.mp4`

// Muted looping preview on the page; click opens the full showreel with sound.
export default function Showreel() {
  const [open, setOpen] = useState(false)
  const full = useRef(null)
  const preview = useInViewVideo()

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    full.current?.play().catch(() => {})
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <button type="button" className="showreel glass" onClick={() => setOpen(true)} aria-label="Play the Denvibes showreel with sound" data-cursor="Play">
        <video ref={preview} src={PREVIEW} poster={POSTER} muted loop playsInline preload="none" aria-hidden="true" />
        <span className="showreel__label"><span className="live-dot" /> Showreel 2026</span>
        <span className="showreel__play"><i aria-hidden="true">▶</i> Watch with sound <small>1:20</small></span>
      </button>
      {open && createPortal(
        <div className="reel-modal" role="dialog" aria-modal="true" aria-label="Denvibes showreel" onClick={() => setOpen(false)}>
          <div className="reel-modal__box" onClick={(e) => e.stopPropagation()}>
            <video ref={full} src={SRC} poster={POSTER} controls playsInline />
          </div>
          <button type="button" className="reel-modal__close" onClick={() => setOpen(false)} aria-label="Close showreel">✕</button>
        </div>,
        document.body,
      )}
    </>
  )
}
