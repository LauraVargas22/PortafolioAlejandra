import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { handmadeLogo, productCategories, products, type Product } from '../data'
import { EASE_OUT } from './motionTokens'
import { Icon } from './Icons'

type CatalogProps = { onBack: () => void }

function ProductLightbox({ items, index, onClose, onChange }: { items: readonly Product[]; index: number; onClose: () => void; onChange: (index: number) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const product = items[index]

  useEffect(() => {
    closeRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length)
      if (event.key === 'ArrowRight') onChange((index + 1) % items.length)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener('keydown', onKeyDown) }
  }, [index, items, onChange, onClose])

  return <motion.div className="catalog-lightbox" role="dialog" aria-modal="true" aria-label={`Vista ampliada de ${product.name}`} onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <button ref={closeRef} className="catalog-lightbox-close round-button" type="button" onClick={onClose} aria-label="Cerrar vista ampliada"><Icon name="close" /></button>
    <button className="catalog-lightbox-nav catalog-lightbox-prev round-button" type="button" onClick={(event) => { event.stopPropagation(); onChange((index - 1 + items.length) % items.length) }} aria-label="Producto anterior"><Icon name="left" /></button>
    <motion.figure className="catalog-lightbox-content" onClick={(event) => event.stopPropagation()} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, ease: EASE_OUT }}>
      <img src={product.image} alt={`${product.name}, ${product.category}`} />
      <figcaption><span className="catalog-card-category">{product.category}</span><strong>{product.name}</strong><p>{product.description}</p></figcaption>
    </motion.figure>
    <button className="catalog-lightbox-nav catalog-lightbox-next round-button" type="button" onClick={(event) => { event.stopPropagation(); onChange((index + 1) % items.length) }} aria-label="Siguiente producto"><Icon name="right" /></button>
  </motion.div>
}

export function Catalog({ onBack }: CatalogProps) {
  const [active, setActive] = useState<number | null>(null)

  const [category, setCategory] = useState<Product['category'] | null>(null)
  const visible = category ? products.filter((product) => product.category === category) : products

  return <div className="catalog-page">
    <header className="catalog-header">
      <a className="brand" href="/" onClick={onBack}><span className="brand-mark">A</span><span>Aleja<strong> Rojas</strong></span></a>
      <a className="catalog-back text-link" href="/" onClick={onBack}>Volver al portafolio <Icon name="arrow" /></a>
    </header>
    <main className="catalog-main">
      <section className="catalog-intro" aria-labelledby="catalog-title">
        <h1 id="catalog-title">Creaciones que<br /><em>guardan una historia.</em></h1>
        <p>Descubre una selección de productos artesanales hechos con paciencia, intención y mucho amor por los detalles.</p>
      </section>
      <div className="catalog-hero-art" aria-label="Logo de Hilos de Amor">
        <div className="catalog-logo-panel"><img src={handmadeLogo} alt="Logo Hilos de Amor" /></div>
      </div>
      <div className="catalog-filter" role="group" aria-label="Filtrar por categoría">
        {[null, ...productCategories].map((option) => <button key={option ?? 'Todos'} type="button" aria-pressed={category === option} onClick={() => setCategory(option)}>{option ?? 'Todos'}</button>)}
      </div>
      <section className="catalog-grid" aria-label="Catálogo de productos">
        {visible.map((product, index) => <motion.button key={product.id} type="button" className="catalog-card" onClick={() => setActive(index)} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: index * 0.06, ease: EASE_OUT }} aria-label={`Ampliar ${product.name}`}>
          <span className="catalog-card-image"><img src={product.image} alt={`${product.name}, ${product.category}`} loading="lazy" /></span>
          <span className="catalog-card-info"><span className="catalog-card-category">{product.category}</span><strong>{product.name}</strong><span className="catalog-card-arrow" aria-hidden="true"><Icon name="arrow" /></span></span>
        </motion.button>)}
      </section>
    </main>
    <AnimatePresence>{active !== null && <ProductLightbox items={visible} index={active} onClose={() => setActive(null)} onChange={setActive} />}</AnimatePresence>
  </div>
}
