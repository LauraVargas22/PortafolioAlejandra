import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react'
import { aboutPhoto, craftPieces, handmadeLogo, specialties, works } from './data'
import { EMAIL, FACEBOOK_URL, INSTAGRAM, PHONE, whatsAppLinkProps } from './contact'
import { Icon } from './components/Icons'
import { WhatsAppFloat } from './components/WhatsAppFloat'
import { Catalog } from './components/Catalog'
import { ServicesPage } from './components/ServicesPage'
import { Coverflow } from './components/Coverflow'
import facebookIcon from './assets/social/facebook.svg'
import instagramIcon from './assets/social/instagram.svg'
import whatsappIcon from './assets/social/whatsapp.svg'
import { EASE_OUT } from './components/motionTokens'
import './App.css'

const Arrow = () => <span className="arrow" aria-hidden="true"><Icon name="arrow" /></span>

const navItems = [
  { id: 'servicios', label: 'Servicios', href: '/servicios' },
  { id: 'sobre-mi', label: 'Sobre mí', href: '#sobre-mi' },
  { id: 'manualidades', label: 'Manualidades', href: '#manualidades' },
  { id: 'catalogo', label: 'Catálogo', href: '/catalogo' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
] as const

function useActiveSection(ids: readonly { id: string }[]) {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id) })
    }, { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach(({ id }) => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [ids])
  return active
}

function Brand({ onClick }: { onClick?: () => void }) {
  return <a className="brand" href="#inicio" onClick={onClick}><span className="brand-mark">A</span><span>Aleja<strong> Rojas</strong></span></a>
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(navItems)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [menuOpen])

  return <header className="site-header">
    <Brand onClick={closeMenu} />
    <nav className="main-nav" aria-label="Navegación principal">
      {navItems.map((item) => <a key={item.id} href={item.href} aria-current={active === item.id ? 'location' : undefined}>{item.label}</a>)}
      <a className="nav-cta" {...whatsAppLinkProps}>Hablemos</a>
    </nav>
    <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen((open) => !open)}>
      <span>{menuOpen ? 'Cerrar' : 'Menú'}</span>
      <span className={`burger ${menuOpen ? 'is-open' : ''}`} aria-hidden="true"><i /><i /></span>
    </button>
    <AnimatePresence>
      {menuOpen && <motion.nav id="mobile-nav" className="mobile-nav" aria-label="Navegación móvil" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }}>
        <ol>{navItems.map((item) => <li key={item.id}><a href={item.href} onClick={closeMenu}>{item.label}</a></li>)}</ol>
        <a className="button button-primary mobile-nav-cta" {...whatsAppLinkProps} onClick={closeMenu}><span>Hablemos</span><Arrow /></a>
      </motion.nav>}
    </AnimatePresence>
  </header>
}

function RotatingWord({ words }: { words: readonly string[] }) {
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), 2600)
    return () => window.clearInterval(id)
  }, [reduce, words.length])
  return <span className="rotating-word" aria-live="off">
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span key={words[index]} initial={{ opacity: 0, transform: 'translateY(60%)', filter: 'blur(6px)' }} animate={{ opacity: 1, transform: 'translateY(0%)', filter: 'blur(0px)' }} exit={{ opacity: 0, transform: 'translateY(-60%)', filter: 'blur(6px)' }} transition={{ duration: 0.55, ease: EASE_OUT }}>{words[index]}</motion.span>
    </AnimatePresence>
  </span>
}

function Intro() {
  return <section id="inicio" className="intro wrap">
    <h1>Tu belleza, <em>en su mejor versión.</em></h1>
    <div className="intro-side">
      <p>Alejandra Rojas, estilista en Duitama, Boyacá</p>
      <a className="button button-primary" href="/servicios"><span>Conoce más</span><Arrow /></a>
    </div>
    <p className="hero-specialty"><span>Especialidad en</span><RotatingWord words={specialties} /></p>
  </section>
}

type Photo = { title: string; src: string; width: number; height: number; alt: string }
type Viewer = { photos: readonly Photo[]; index: number }

function Lightbox({ photos, index, onClose, onChange }: Viewer & { onClose: () => void; onChange: (index: number) => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const photo = photos[index]
  const step = (delta: number) => onChange((index + delta + photos.length) % photos.length)

  // <dialog> modal: atrapa el foco, cierra con Escape y devuelve el foco a la foto de origen.
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = ''; dialog?.close() }
  }, [])

  return <dialog ref={dialogRef} className="lightbox" aria-label={photo.title} onCancel={(event) => { event.preventDefault(); onClose() }}
    onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
    onKeyDown={(event) => { if (event.key === 'ArrowRight') step(1); if (event.key === 'ArrowLeft') step(-1) }}>
    <button className="lightbox-close round-button" type="button" onClick={onClose} aria-label="Cerrar foto"><Icon name="close" /></button>
    <button className="lightbox-nav lightbox-prev round-button" type="button" aria-label="Foto anterior" onClick={() => step(-1)}><Icon name="left" /></button>
    <figure>
      <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />
      <figcaption>{photo.title}</figcaption>
    </figure>
    <button className="lightbox-nav lightbox-next round-button" type="button" aria-label="Foto siguiente" onClick={() => step(1)}><Icon name="right" /></button>
  </dialog>
}

function useViewer() {
  const [viewer, setViewer] = useState<Viewer | null>(null)
  const close = useCallback(() => setViewer(null), [])
  const lightbox = viewer && <Lightbox {...viewer} onClose={close} onChange={(index) => setViewer({ ...viewer, index })} />
  return { open: setViewer, lightbox }
}

function Showcase() {
  const { open, lightbox } = useViewer()
  return <section className="works" aria-labelledby="works-title">
    <h2 id="works-title" className="sr-only">Trabajos realizados</h2>
    <Coverflow items={works} label="Trabajos" getKey={(work) => work.title} getLabel={(work) => work.title} onOpen={(index) => open({ photos: works, index })} renderItem={(work, isActive) => <>
      <img src={work.src} alt={work.alt} width={work.width} height={work.height} draggable={false} decoding="async" />
      <span className="coverflow-caption"><span>{work.title}<small>{work.service}</small></span>{isActive && <span className="coverflow-hint">Ampliar <Icon name="arrow" /></span>}</span>
    </>} />
    {lightbox}
  </section>
}

function About() {
  return <section id="sobre-mi" className="about">
    <div className="wrap">
      <h2>Más que un look. <em>Un momento para ti.</em></h2>
      <div className="about-split">
        <div className="about-text">
          <p className="lead">Soy <strong>Alejandra Rojas,</strong> estilista profesional, y cada servicio que realizo refleja mi dedicación, creatividad y atención a los detalles.</p>
          <p>Mi propósito es resaltar la belleza de cada persona y crear looks que la hagan sentir auténtica, segura y especial.</p>
        </div>
        <figure className="about-figure">
          <div className="about-frame">
            {aboutPhoto
              ? <img src={aboutPhoto} alt="Alejandra Rojas" width={1200} height={1500} loading="lazy" decoding="async" />
              : <div className="about-placeholder"><span aria-hidden="true">AR</span><p>Foto de Alejandra<small>Vertical 4:5 · 1200×1500 px</small></p></div>}
          </div>
        </figure>
      </div>
    </div>
  </section>
}

function Handmade() {
  const { open, lightbox } = useViewer()
  return <section id="manualidades" className="handmade wrap">
    <div className="handmade-head">
      <img className="handmade-logo" src={handmadeLogo} alt="Hilos de Amor" />
      <h2>También creo <em>con mis manos.</em></h2>
      <a className="button button-primary" href="/catalogo"><span>Ver catálogo</span><Arrow /></a>
    </div>
    <ul className="craft-gallery">
      {craftPieces.map((piece, index) => <motion.li key={piece.title} className={`craft craft-${index + 1}`} initial={{ opacity: 0, transform: 'translateY(28px)' }} whileInView={{ opacity: 1, transform: 'translateY(0px)' }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.7, delay: index * 0.08, ease: EASE_OUT }}>
        <button type="button" aria-label={`Ampliar foto: ${piece.title}`} onClick={() => open({ photos: craftPieces, index })}>
          <span className="craft-photo"><img src={piece.src} alt={piece.alt} width={piece.width} height={piece.height} loading="lazy" decoding="async" /></span>
          <span className="craft-tag">{piece.title}</span>
        </button>
      </motion.li>)}
    </ul>
    {lightbox}
  </section>
}

const contactLinks = [
  { label: 'Correo', icon: 'mail', value: EMAIL, href: `mailto:${EMAIL}`, external: false },
  { label: 'Teléfono', icon: 'phone', value: PHONE.label, href: PHONE.href, external: false },
  { label: 'Instagram', icon: 'instagram', value: INSTAGRAM.label, href: INSTAGRAM.href, external: true },
] as const

function Contact() {
  return <section id="contacto" className="contact">
    <div className="wrap contact-card">
      <div className="contact-head">
        <h2>Agenda tu cita</h2>
        <p>Reserva tu espacio o resuelve tus dudas en un clic.</p>
      </div>
      <ul className="contact-list">
        {contactLinks.map((link) => <li key={link.label}>
          <a href={link.href} {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
            <span className="contact-icon"><Icon name={link.icon} /></span>
            <span><small>{link.label}</small><span className="contact-value">{link.value}</span></span>
          </a>
        </li>)}
      </ul>
      <a className="button button-light contact-cta" {...whatsAppLinkProps}><SocialIcon src={whatsappIcon} /><span>Hablemos</span><Arrow /></a>
    </div>
  </section>
}

/** Logo de marca (Simple Icons, CC0) pintado con el color del texto. */
const SocialIcon = ({ src }: { src: string }) => <span className="social-icon" style={{ maskImage: `url("${src}")`, WebkitMaskImage: `url("${src}")` }} aria-hidden="true" />

function Footer() {
  return <footer className="footer wrap">
    <p className="footer-word" aria-hidden="true">Aleja<em> Rojas</em></p>
    <div className="footer-links">
      <nav aria-label="Secciones">
        <ul>{navItems.map((item) => <li key={item.id}><a href={item.href}>{item.label}</a></li>)}</ul>
      </nav>
      <ul className="social" aria-label="Contacto y redes">
        <li><a {...whatsAppLinkProps} aria-label={`WhatsApp ${PHONE.label}`}><SocialIcon src={whatsappIcon} /></a></li>
        <li><a href={INSTAGRAM.href} target="_blank" rel="noreferrer" aria-label={`Instagram ${INSTAGRAM.label}`}><SocialIcon src={instagramIcon} /></a></li>
        <li>{FACEBOOK_URL
          ? <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" aria-label="Facebook"><SocialIcon src={facebookIcon} /></a>
          : <span className="social-pending" role="img" aria-label="Facebook, próximamente"><SocialIcon src={facebookIcon} /></span>}</li>
      </ul>
    </div>
    <div className="footer-row">
      <Brand />
      <span>© 2026 Laura Vargas · Desarrollo web</span>
      <a className="text-link" href="#inicio">Volver arriba <Icon name="up" /></a>
    </div>
  </footer>
}

function App() {
  const [path, setPath] = useState(() => window.location.pathname)
  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])
  if (path.replace(/\/+$/, '') === '/servicios') return <><ServicesPage /><WhatsAppFloat /></>
  if (path.replace(/\/+$/, '') === '/catalogo') return <><Catalog onBack={() => setPath('/')} /><WhatsAppFloat /></>
  return <MotionConfig reducedMotion="user">
    <a className="skip-link" href="#sobre-mi">Saltar al contenido</a>
    <Header />
    <main><Intro /><Showcase /><About /><Handmade /><Contact /></main>
    <Footer />
    <WhatsAppFloat />
  </MotionConfig>
}

export default App
