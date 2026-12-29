import virgenImage from './images/manualidades/virgen.jpg'
import sombreroImage from './images/manualidades/sombrero.png'
import portallavesImage from './images/manualidades/portallaves.png'
import portallavesAltImage from './images/manualidades/portallaves1.png'
import materaImage from './images/manualidades/matera.jpg'
import materaAltImage from './images/manualidades/matera2.png'
import logoHilosDeAmor from './images/manualidades/logoHilosdeAmor.png'
import alisadoPhoto from './images/serviciosSalon/Alisado.webp'
import tinte1Photo from './images/serviciosSalon/Tinte1.webp'
import tinte2Photo from './images/serviciosSalon/Tinte2.webp'
import tinte3Photo from './images/serviciosSalon/Tinte3.webp'

export type Product = {
  id: string
  name: string
  category: string
  description: string
  image: string
}

export const products: Product[] = [
  { id: 'virgen', name: 'Virgen decorativa', category: 'Arte religioso', description: 'Una pieza artesanal hecha para acompañar espacios especiales con calidez y detalle.', image: virgenImage },
  { id: 'sombrero', name: 'Sombrero pintado', category: 'Accesorios', description: 'Sombreros personalizados con diseños que representan cultura.', image: sombreroImage },
  { id: 'portallaves', name: 'Portallaves Tepeyac', category: 'Decoración', description: 'Diseño personalizado para darle estilo a tu hogar.', image: portallavesImage },
  { id: 'portallaves-2', name: 'Portallaves dulce hogar', category: 'Decoración', description: 'Detalles hechos a mano para darle personalidad a tus rincones.', image: portallavesAltImage },
  { id: 'matera', name: 'Matera artesanal', category: 'Hogar', description: 'Un detalle pequeño ideal para un presente.', image: materaImage },
  { id: 'matera-2', name: 'Matera colgante', category: 'Hogar', description: 'Un hogar especial para tus plantas, creado con paciencia y amor.', image: materaAltImage },
]

export const handmadeLogo = logoHilosDeAmor

export type Photo = {
  src: string
  width: number
  height: number
  alt: string
  /** Punto focal (object-position) para que el recorte nunca corte el cabello. */
  focus: string
}

export const photos = {
  alisado: { src: alisadoPhoto, width: 864, height: 1149, alt: 'Cabello largo, oscuro y liso con brillo después de un alisado', focus: '50% 50%' },
  iluminaciones: { src: tinte1Photo, width: 864, height: 1149, alt: 'Cabello largo con iluminaciones doradas sobre base castaña', focus: '64% 45%' },
  degradado: { src: tinte2Photo, width: 576, height: 1024, alt: 'Coloración degradada de castaño a rubio con corte en V', focus: '50% 25%' },
  reflejos: { src: tinte3Photo, width: 864, height: 1149, alt: 'Melena muy larga con reflejos ceniza sobre base oscura', focus: '50% 60%' },
} satisfies Record<string, Photo>

export const heroPhoto: Photo = photos.reflejos

export type Service = { name: string; description: string; photo?: Photo; work?: string }

// Solo llevan foto los servicios que tienen un trabajo real en images/serviciosSalon.
export const services: Service[] = [
  { name: 'Coloración', description: 'Transforma tu apariencia con colores que resaltan tu estilo único.', photo: photos.iluminaciones, work: 'Iluminaciones' },
  { name: 'Cuidado capilar', description: 'Rituales pensados para devolverle intención, brillo y movimiento a tu cabello.', photo: photos.alisado, work: 'Alisado' },
  { name: 'Estilismo', description: 'Cortes, peinados y una propuesta que se adapta a tu manera de llevarte.', photo: photos.degradado, work: 'Corte y color' },
  { name: 'Maquillaje', description: 'Looks para celebrar, crear y sentirte cómoda frente a cualquier ocasión.' },
  { name: 'Manicure y pedicure', description: 'El cuidado que tus manos y pies necesitan.' },
  { name: 'Cejas y pestañas', description: 'Extensión de pestañas, laminado de cejas y lifting de pestañas.' },
  { name: 'Hydrolips', description: 'Hidratación profunda para labios.' },
]

export const handmade = {
  description: 'Productos artesanales que promueven la producción local y la sostenibilidad, llevando calidez y dedicación en cada creación.',
  link: '#',
  items: [
    { title: products[0].name, image: products[0].image },
    { title: products[2].name, image: products[2].image },
    { title: products[4].name, image: products[4].image },
  ],
}

export const timeline = [
  { date: '[Fecha]', title: '[Formación o certificación por agregar]', description: 'Espacio reservado para una formación confirmada.' },
  { date: '[Fecha]', title: '[Experiencia profesional por agregar]', description: 'Espacio reservado para una experiencia confirmada.' },
  { date: 'Próximamente', title: 'Nuevos capítulos', description: 'La historia sigue escribiéndose.' },
]

export const gallery = [
  { title: 'Iluminaciones', photo: photos.iluminaciones },
  { title: 'Alisado', photo: photos.alisado },
  { title: 'Corte y color', photo: photos.degradado },
  { title: 'Reflejos ceniza', photo: photos.reflejos },
]
