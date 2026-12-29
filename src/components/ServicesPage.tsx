import { useState, type CSSProperties } from 'react'
import { serviceCategories } from '../data'
import { whatsAppLinkProps } from '../contact'
import whatsappIcon from '../assets/social/whatsapp.svg'
import { Icon } from './Icons'

// Las fotos se toman por nombre desde images/categorias (ver LEEME.txt).
const files = import.meta.glob<string>('../images/categorias/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })
const photos: Record<string, string> = {}
for (const [path, src] of Object.entries(files)) photos[path.split('/').pop()!.replace(/\.\w+$/, '')] = src

export function ServicesPage() {
  const [selected, setSelected] = useState<string | null>(null)
  const filters = [{ id: null, name: 'Todos' }, ...serviceCategories]

  return <div className="services-page">
    <header className="services-header">
      <a className="brand" href="/"><span className="brand-mark">A</span><span>Aleja<strong> Rojas</strong></span></a>
      <a className="text-link" href="/">Volver al portafolio <Icon name="arrow" /></a>
    </header>
    <main className="services wrap">
      <div className="services-head">
        <h1>Servicios <em>para ti.</em></h1>
        <div className="services-filter" role="group" aria-label="Filtrar por categoría">
          {filters.map((filter) => <button key={filter.name} type="button" aria-pressed={selected === filter.id} onClick={() => setSelected(filter.id)}>{filter.name}</button>)}
        </div>
      </div>
      <div className="service-list">
        {serviceCategories.map((category) => {
          // Hasta tres columnas, llenadas de arriba hacia abajo.
          const rows = Math.ceil(category.services.length / 3)
          return <article key={category.id} className="service-card" hidden={selected !== null && selected !== category.id}>
            <div className="service-cover">
              {photos[category.id] && <img src={photos[category.id]} alt="" />}
              <h2><Icon name={category.icon} />{category.name}</h2>
            </div>
            <ul className="service-names" style={{ '--rows': rows } as CSSProperties}>
              {category.services.map((name) => <li key={name}>{name}</li>)}
            </ul>
          </article>
        })}
      </div>
      <div className="services-ask">
        <p>¿Te interesa alguno? Consúltalo por WhatsApp</p>
        <a className="services-whatsapp" {...whatsAppLinkProps}><span className="social-icon" style={{ maskImage: `url("${whatsappIcon}")`, WebkitMaskImage: `url("${whatsappIcon}")` }} aria-hidden="true" />Consultar por WhatsApp</a>
      </div>
    </main>
  </div>
}
