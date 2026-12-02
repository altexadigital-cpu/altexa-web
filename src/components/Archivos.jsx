import { useEffect, useRef, useState } from 'react'
import '../styles/archivos.css'

const WA = 'https://wa.me/527228028393'

const FILES = [
  { name: 'servicios', ext: 'pdf', title: 'Servicios', text: 'Todo lo que ALTEXA puede hacer por tu negocio.', items: ['Desarrollo web', 'Gestión de redes sociales', 'Creatividades publicitarias', 'Branding e identidad', 'Catálogos digitales'] },
  { name: 'paginas-web', ext: 'html', title: 'Páginas web', text: 'Un sitio claro y profesional para presentar tu negocio.', items: ['Diseño adaptable a celular, tablet y computadora', 'Contenido organizado', 'Botón directo a tu WhatsApp'] },
  { name: 'branding', ext: 'fig', title: 'Branding', text: 'Una identidad visual que hace que tu negocio se recuerde.', items: ['Logotipo e identidad visual', 'Paleta de colores y tipografías', 'Piezas coherentes para tus redes'] },
  { name: 'redes', ext: 'psd', title: 'Redes sociales', text: 'Contenido para que tu perfil se vea profesional y constante.', items: ['Planeación de contenido', 'Diseño de publicaciones', 'Estilo visual consistente'] },
  { name: 'publicidad', ext: 'ai', title: 'Publicidad', text: 'Piezas gráficas claras, cuidadas y listas para compartir.', items: ['Diseño para plataformas', 'Piezas para campañas', 'Comunicación visual'] },
  { name: 'contacto', ext: 'txt', title: 'Contacto', text: 'Cuéntanos de tu negocio y te decimos cómo ayudarte.', items: ['WhatsApp: 722 802 8393', 'Instagram: @altexa.digital', 'TikTok: @ALTEXA.DIGITAL'] },
]

function Win({ file, slot, z, onFront, onClose }) {
  const ref = useRef(null)
  const [pos, setPos] = useState(() => {
    const w = Math.min(430, window.innerWidth - 24)
    return {
      x: Math.max(12, window.innerWidth / 2 - w / 2 + (slot - 2.5) * 34),
      y: Math.max(90, window.innerHeight / 2 - 190 + (slot - 2.5) * 30),
    }
  })

  const startDrag = (e) => {
    if (e.target.closest('.archivo-win__x')) return
    const bar = e.currentTarget
    const dx = e.clientX - pos.x
    const dy = e.clientY - pos.y
    bar.setPointerCapture(e.pointerId)
    const move = (ev) => setPos({ x: Math.min(window.innerWidth - 60, ev.clientX - dx), y: Math.max(0, ev.clientY - dy) })
    const up = () => { bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', up) }
    bar.addEventListener('pointermove', move)
    bar.addEventListener('pointerup', up)
  }

  return (
    <div ref={ref} className="archivo-win" style={{ left: pos.x, top: pos.y, zIndex: z }} onPointerDown={onFront}>
      <div className="archivo-win__bar" onPointerDown={startDrag}>
        <button type="button" className="archivo-win__x" aria-label="Cerrar archivo" onClick={onClose} />
        <span>{file.name}.{file.ext}</span>
      </div>
      <div className="archivo-win__body">
        <h3>{file.title}</h3>
        <p>{file.text}</p>
        <ul>{file.items.map((t) => <li key={t}>{t}</li>)}</ul>
        <a className="button button--light" href={WA} target="_blank" rel="noopener noreferrer">Cotizar por WhatsApp</a>
      </div>
    </div>
  )
}

export default function Archivos() {
  const [wins, setWins] = useState([])
  const zc = useRef(500)
  const idc = useRef(0)

  const open = (i) => setWins((w) => {
    const ex = w.find((x) => x.i === i)
    if (ex) return w.map((x) => (x.i === i ? { ...x, z: ++zc.current } : x))
    return [...w, { i, id: idc.current++, z: ++zc.current, slot: w.length % 6 }]
  })
  const close = (i) => setWins((w) => w.filter((x) => x.i !== i))
  const front = (i) => setWins((w) => w.map((x) => (x.i === i ? { ...x, z: ++zc.current } : x)))

  useEffect(() => {
    const k = (e) => {
      if (e.key !== 'Escape') return
      setWins((w) => {
        if (!w.length) return w
        const top = w.reduce((a, b) => (a.z > b.z ? a : b))
        return w.filter((x) => x.i !== top.i)
      })
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])

  return (
    <section className="archivos section-shell section-space" id="archivos">
      <div className="section-heading section-heading--left" data-reveal>
        <span className="eyebrow"><span className="eyebrow-dot" />EXPLORA ALTEXA</span>
        <h2>Abre nuestros <span className="text-gradient">archivos.</span></h2>
        <p>Haz clic en cada archivo y descubre qué podemos hacer por tu negocio.</p>
      </div>
      <div className="archivos__grid">
        {FILES.map((f, i) => (
          <button key={f.name} type="button" className={`archivo${wins.some((w) => w.i === i) ? ' is-open' : ''}`} onClick={() => open(i)}>
            <div className="archivo__doc"><b>{f.ext}</b></div>
            <span>{f.name}.{f.ext}</span>
            <small>{f.title}</small>
          </button>
        ))}
      </div>
      {wins.map((w) => (
        <Win key={w.id} file={FILES[w.i]} slot={w.slot} z={w.z} onFront={() => front(w.i)} onClose={() => close(w.i)} />
      ))}
    </section>
  )
}
