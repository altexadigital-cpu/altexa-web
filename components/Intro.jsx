import { useEffect, useState } from 'react'

const PLAY_MS = 3400
const EXIT_MS = 800

// Presentación de entrada: el logotipo se dibuja, aparece el nombre y la pantalla sube para revelar el sitio.
export default function Intro() {
  const [phase, setPhase] = useState(() => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'done' : 'play'))

  useEffect(() => {
    if (phase === 'done') { document.body.style.overflow = ''; return undefined }
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => setPhase(phase === 'play' ? 'exit' : 'done'), phase === 'play' ? PLAY_MS : EXIT_MS)
    return () => clearTimeout(t)
  }, [phase])

  if (phase === 'done') return null

  return (
    <div className={`intro${phase === 'exit' ? ' intro--exit' : ''}`} role="presentation">
      <div className="intro__stage">
        <svg className="intro__mark" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle pathLength="1" cx="24" cy="24" r="21.25" />
          <path pathLength="1" d="m15.4 32.1 8.6-17.2 8.6 17.2M19.3 25.8h9.4" />
        </svg>
        <p className="intro__name">ALTEXA</p>
        <p className="intro__descriptor">DIGITAL AGENCY</p>
        <p className="intro__tagline">Construimos tu presencia. Impulsamos tu crecimiento.</p>
      </div>
      <span className="intro__progress" aria-hidden="true" />
      <button type="button" className="intro__skip" onClick={() => setPhase('exit')}>Saltar intro</button>
    </div>
  )
}
