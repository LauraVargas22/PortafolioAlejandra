import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { gallery, handmade, handmadeLogo, heroPhoto, services, timeline, type Photo } from './data'
import { whatsAppLinkProps } from './contact'
import { Icon } from './components/Icons'
import { WhatsAppFloat } from './components/WhatsAppFloat'
import { Catalog } from './components/Catalog'
import { Coverflow } from './components/Coverflow'
import { Magnetic, Reveal, SplitWords, Stagger, TiltCard } from './components/motion'
import { EASE_OUT, SPRING_SOFT, staggerChild } from './components/motionTokens'
import './App.css'

const Arrow = () => <span className="arrow" aria-hidden="true"><Icon name="arrow" /></span>

function WorkPhoto({ photo, priority = false }: { photo: Photo; priority?: boolean }) {
  return <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} style={{ objectPosition: photo.focus }} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" draggable={false} />
}

const navItems = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'manualidades', label: 'Manualidades' },
  { id: 'galeria', label: 'Galería' },
  { id: 'catalogo', label: 'Catálogo' },
] as const

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id) })
    }, { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [ids])
  return active
}

function Brand({ onClick }: { onClick?: () => void }) {
  return <a className="brand" href="#inicio" onClick={onClick}><span className="brand-mark">A</span><span>Aleja<strong> Rojas</strong></span></a>
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(navItems.map((item) => item.id))
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (value) => setScrolled(value > 24))
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [menuOpen])

  return <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
    <Brand onClick={closeMenu} />
    <nav className="main-nav" aria-label="Navegación principal">
      {navItems.map((item) => <a key={item.id} href={item.id === 'catalogo' ? '/catalogo' : `#${item.id}`} aria-current={active === item.id ? 'location' : undefined}>
        {active === item.id && <motion.span layoutId="nav-pill" className="nav-pill" transition={SPRING_SOFT} />}
        <span>{item.label}</span>
      </a>)}
      <Magnetic><a className="nav-cta" {...whatsAppLinkProps}>Hablemos <Arrow /></a></Magnetic>
    </nav>
    <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen((open) => !open)}>
      <span>{menuOpen ? 'Cerrar' : 'Menú'}</span>
      <span className={`burger ${menuOpen ? 'is-open' : ''}`} aria-hidden="true"><i /><i /></span>
    </button>
    <AnimatePresence>
      {menuOpen && <motion.nav id="mobile-nav" className="mobile-nav" aria-label="Navegación móvil" initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }} animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }} exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.45, ease: EASE_OUT }}>
        <motion.ol initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } } }}>
          {[...navItems, { id: 'contacto', label: 'Contacto' }].map((item, index) => <motion.li key={item.id} variants={staggerChild}>
            <a href={item.id === 'catalogo' ? '/catalogo' : `#${item.id}`} onClick={closeMenu}><small>0{index + 1}</small>{item.label}</a>
          </motion.li>)}
        </motion.ol>
        <a className="button button-primary mobile-nav-cta" {...whatsAppLinkProps} onClick={closeMenu}><span>Hablemos</span><Arrow /></a>
        <p className="mobile-nav-foot">Estilismo integral · Duitama, Boyacá</p>
      </motion.nav>}
    </AnimatePresence>
  </header>
}

function SectionHeading({ title, copy }: { title: ReactNode; copy?: string }) {
  return <Reveal className="section-heading" distance={18}>
    <h2>{title}</h2>
    {copy && <p className="section-copy">{copy}</p>}
  </Reveal>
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

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['translateY(0px)', 'translateY(60px)'])
  const rise = (delay: number) => ({ initial: { opacity: 0, transform: 'translateY(16px)' }, animate: { opacity: 1, transform: 'translateY(0px)' }, transition: { duration: 0.8, ease: EASE_OUT, delay } })

  return <section id="inicio" ref={ref} className="hero">
    <div className="hero-copy">
      <motion.p className="hero-place" {...rise(0.1)}>Alejandra Rojas, estilista en Duitama, Boyacá</motion.p>
      <h1><SplitWords text="Tu belleza," delay={0.15} /> <em><SplitWords text="en su mejor versión." delay={0.3} /></em></h1>
      <motion.p className="hero-intro" {...rise(0.6)}>En cada trabajo pongo dedicación, creatividad y amor por los detalles para resaltar la belleza y el estilo único de cada persona.</motion.p>
      <motion.div className="hero-actions" {...rise(0.7)}>
        <a className="button button-primary" {...whatsAppLinkProps}><span>Hablemos</span><Arrow /></a>
        <a className="text-link" href="#servicios">Descubrir servicios <Icon name="down" /></a>
      </motion.div>
      <motion.p className="hero-specialty" {...rise(0.8)}>
        <span>Especialidad en</span><RotatingWord words={services.map((service) => service.name.toLowerCase())} />
      </motion.p>
    </div>
    <motion.figure className="hero-photo" initial={{ clipPath: 'inset(12% 0 0 0)', opacity: 0 }} animate={{ clipPath: 'inset(0% 0 0 0)', opacity: 1 }} transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.15 }}>
      <motion.div className="hero-photo-inner" style={{ transform: imageY }}><WorkPhoto photo={heroPhoto} priority /></motion.div>
      <figcaption>Trabajo realizado en el salón</figcaption>
    </motion.figure>
  </section>
}

const aboutPillars = [
  { title: 'Escuchar', copy: 'Lo que quieres.' },
  { title: 'Observar', copy: 'Lo que te hace sentir bien.' },
  { title: 'Traducir', copy: 'En una propuesta que se sienta propia.' },
] as const

function About() {
  return <section id="sobre-mi" className="about section-shell">
    <div className="about-head">
      <SectionHeading title={<>Más que un look.<br /><em>Un momento para ti.</em></>} />
      <Reveal as="p" className="lead" distance={18}>Soy Alejandra Rojas, estilista profesional, y cada servicio que realizo refleja mi dedicación, creatividad y atención a los detalles.</Reveal>
    </div>
    <div className="about-copy">
      <Reveal as="p" distance={18}>En este espacio podrás conocer un poco más sobre mi trabajo y mi pasión por la belleza. Mi propósito es resaltar la belleza de cada persona y crear looks que la hagan sentir auténtica, segura y especial.</Reveal>
      <Stagger as="ol" className="pillars">
        {aboutPillars.map((pillar) => <motion.li key={pillar.title} variants={staggerChild}><strong>{pillar.title}</strong><span>{pillar.copy}</span></motion.li>)}
      </Stagger>
      <Reveal distance={18}><a className="text-link" href="#contacto">Conocer más sobre Alejandra <Icon name="arrow" /></a></Reveal>
    </div>
  </section>
}

const photoReveal = { hidden: { clipPath: 'inset(14% 0 0 0)', opacity: 0 }, show: { clipPath: 'inset(0% 0 0 0)', opacity: 1, transition: { duration: 0.9, ease: EASE_OUT } } }

function Services() {
  const featured = services.filter((service) => service.photo)
  const others = services.filter((service) => !service.photo)

  return <section id="servicios" className="services section-shell">
    <div className="services-head">
      <SectionHeading title={<>Rituales <em>de belleza</em></>} />
      <Reveal as="p" className="section-copy" distance={18}>Propuestas para acompañar tu estilo, tu ritmo y el momento que estás viviendo.</Reveal>
    </div>
    <div className="service-showcase">
      {featured.map((service) => <article className="service-feature" key={service.name}>
        <motion.div className="service-figure" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          <motion.div className="service-image" variants={photoReveal}>
            <WorkPhoto photo={service.photo!} />
            <span className="service-tag">{service.work}</span>
          </motion.div>
        </motion.div>
        <h3>{service.name}</h3>
        <p>{service.description}</p>
      </article>)}
    </div>
    <ul className="service-list">
      {others.map((service) => <li key={service.name}>
        <h3>{service.name}</h3>
        <p>{service.description}</p>
        <a className="text-link" {...whatsAppLinkProps} aria-label={`Consultar ${service.name} por WhatsApp`}>Consultar <Icon name="arrow" /></a>
      </li>)}
    </ul>
  </section>
}

function Handmade() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const depth = [
    useTransform(scrollYProgress, [0, 1], ['translateY(40px)', 'translateY(-40px)']),
    useTransform(scrollYProgress, [0, 1], ['translateY(110px)', 'translateY(-110px)']),
    useTransform(scrollYProgress, [0, 1], ['translateY(70px)', 'translateY(-70px)']),
  ]
  return <section id="manualidades" ref={ref} className="handmade section-shell">
    <div className="handmade-copy">
      <SectionHeading title={<>También creo<br /><em>con mis manos.</em></>} />
      <Reveal as="p">{handmade.description}</Reveal>
      <Reveal className="handmade-logo-wrap"><img className="handmade-logo" src={handmadeLogo} alt="Hilos de Amor" /></Reveal>
      <Reveal delay={0.1}><Magnetic><a className="button button-primary" href="/catalogo"><span>Visitar catálogo</span><Arrow /></a></Magnetic></Reveal>
    </div>
    <div className="craft-stack">
      {handmade.items.map((item, index) => <motion.div className={`craft-layer craft-layer-${index + 1}`} key={item.title} style={{ transform: depth[index % depth.length] }}>
        <Reveal delay={index * 0.1}>
          <TiltCard as="article" className="craft-card"><img src={item.image} alt={item.title} loading="lazy" /><span>{item.title}</span></TiltCard>
        </Reveal>
      </motion.div>)}
    </div>
  </section>
}

// La trayectoria se publica cuando haya fechas reales en data.ts; mientras tanto no se muestran textos de relleno.
const confirmedTimeline = timeline.filter((item) => !item.date.startsWith('['))
const hasHistory = confirmedTimeline.some((item) => item.date !== 'Próximamente')

function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const progress = useTransform(scrollYProgress, (v) => `scaleY(${v})`)
  return <section className="experience section-shell">
    <SectionHeading title={<>Mi <em>trayectoria.</em></>} />
    <div className="timeline" ref={ref}>
      <span className="timeline-rail" aria-hidden="true"><motion.i style={{ transform: progress }} /></span>
      {confirmedTimeline.map((item, index) => <Reveal as="article" className="timeline-item" key={item.title} delay={index * 0.05}>
        <span className="timeline-dot" aria-hidden="true" />
        <span className="timeline-date">{item.date}</span>
        <h3>{item.title}</h3><p>{item.description}</p>
      </Reveal>)}
    </div>
  </section>
}

function Gallery() {
  const [active, setActive] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (active === null) return
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null)
      if (event.key === 'ArrowRight') setActive((active + 1) % gallery.length)
      if (event.key === 'ArrowLeft') setActive((active - 1 + gallery.length) % gallery.length)
    }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [active])

  return <section id="galeria" className="gallery section-shell">
    <div className="gallery-header">
      <SectionHeading title={<>Detalles que <em>hablan por sí solos.</em></>} />
      <Reveal as="p" className="section-copy" distance={18}>Trabajos realizados en el salón. Toca una foto para verla completa.</Reveal>
    </div>
    <Reveal distance={40}>
      <Coverflow items={gallery} label="Galería" getKey={(item) => item.title} getLabel={(item) => item.title} onOpen={setActive} renderItem={(item, isActive) => <>
        <WorkPhoto photo={item.photo} />
        <span className="coverflow-caption"><span>{item.title}</span>{isActive && <span className="coverflow-hint">Ampliar <Arrow /></span>}</span>
      </>} />
    </Reveal>
    <AnimatePresence>
      {active !== null && <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Vista ampliada de la galería" onClick={() => setActive(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease: EASE_OUT }}>
        <button ref={closeRef} className="lightbox-close round-button" type="button" onClick={() => setActive(null)} aria-label="Cerrar galería"><Icon name="close" /></button>
        <button className="lightbox-nav lightbox-prev round-button" type="button" aria-label="Imagen anterior" onClick={(event) => { event.stopPropagation(); setActive((active - 1 + gallery.length) % gallery.length) }}><Icon name="left" /></button>
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure key={active} onClick={(event) => event.stopPropagation()} initial={{ opacity: 0, transform: 'scale(0.96)' }} animate={{ opacity: 1, transform: 'scale(1)' }} exit={{ opacity: 0, transform: 'scale(0.96)' }} transition={{ duration: 0.25, ease: EASE_OUT }}>
            <img src={gallery[active].photo.src} alt={gallery[active].photo.alt} />
            <figcaption>{gallery[active].title}</figcaption>
          </motion.figure>
        </AnimatePresence>
        <button className="lightbox-nav lightbox-next round-button" type="button" aria-label="Imagen siguiente" onClick={(event) => { event.stopPropagation(); setActive((active + 1) % gallery.length) }}><Icon name="right" /></button>
      </motion.div>}
    </AnimatePresence>
  </section>
}

const contactLinks = [
  { label: 'Correo', value: 'alejarojaspersonal@gmail.com', href: 'mailto:alejarojaspersonal@gmail.com', external: false },
  { label: 'Teléfono', value: '310 349 70 78', href: 'tel:+573103497078', external: false },
  { label: 'Instagram', value: '@mrojasbecerra', href: 'https://www.instagram.com/mrojasbecerra?exln=MTc3dmFreWZiejNjMg==', external: true },
] as const

function Contact() {
  return <section id="contacto" className="contact section-shell">
    <div className="contact-head">
      <h2 className="contact-title"><Reveal distance={30}>Tu próximo</Reveal><Reveal distance={30} delay={0.08}><em>capítulo empieza aquí.</em></Reveal></h2>
      <Reveal delay={0.15}><Magnetic strength={0.3}><a className="button button-light button-xl" {...whatsAppLinkProps}><span>Hablemos</span><Arrow /></a></Magnetic></Reveal>
    </div>
    <div className="contact-details">
      <Reveal as="p">No dudes en contactarme para cualquier consulta o reserva.</Reveal>
      <Stagger as="ul" className="contact-list">
        {contactLinks.map((link) => <motion.li key={link.label} variants={staggerChild}>
          <a className="contact-link" href={link.href} {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}><small>{link.label}</small><span>{link.value}</span><Arrow /></a>
        </motion.li>)}
      </Stagger>
    </div>
  </section>
}

function Footer() {
  return <footer className="footer section-shell">
    <p className="footer-word" aria-hidden="true">Aleja<em> Rojas</em></p>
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
  if (path.replace(/\/+$/, '') === '/catalogo') return <><Catalog onBack={() => setPath('/')} /><WhatsAppFloat /></>
  return <MotionConfig reducedMotion="user">
    <a className="skip-link" href="#sobre-mi">Saltar al contenido</a>
    <Header />
    <main><Hero /><About /><Services /><Handmade />{hasHistory && <Experience />}<Gallery /><Contact /></main>
    <Footer />
    <WhatsAppFloat />
  </MotionConfig>
}

export default App
