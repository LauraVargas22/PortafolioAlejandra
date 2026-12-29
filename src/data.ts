import type { IconName } from './components/Icons'
import aretesImage from './images/manualidades/aretes.webp'
import aretes2Image from './images/manualidades/aretes2.webp'
import juegoImage from './images/manualidades/juego.webp'
import juego2Image from './images/manualidades/juego2.webp'
import teteraImage from './images/manualidades/tetera.webp'
import velaImage from './images/manualidades/vela.webp'
import materaColgante2Image from './images/manualidades/materaColgante2.webp'
import materaColgante3Image from './images/manualidades/materaColgante3.webp'
import matera2Image from './images/manualidades/matera2.webp'
import portallaverosImage from './images/manualidades/portallaveros.webp'
import portallaves1Image from './images/manualidades/portallaves1.webp'
import virgenPiedraImage from './images/manualidades/virgenPiedra.webp'
import virgenPuntoImage from './images/manualidades/virgenPunto.webp'
import virgenPiece from './images/manualidades/virgen.webp'
import sombreroPiece from './images/manualidades/sombrero.webp'
import portallavesPiece from './images/manualidades/portallaves.webp'
import materaPiece from './images/manualidades/matera.webp'
import logoHilosDeAmor from './images/manualidades/logoHilosdeAmor.png'
import alisadoPhoto from './images/serviciosSalon/Alisado.webp'
import tinte1Photo from './images/serviciosSalon/Tinte1.webp'
import tinte2Photo from './images/serviciosSalon/Tinte2.webp'
import tinte3Photo from './images/serviciosSalon/Tinte3.webp'
import tinte4Photo from './images/serviciosSalon/Tinte4.webp'
import peinadoPhoto from './images/serviciosSalon/Peinado.webp'

export const productCategories = ['Portallaves', 'Accesorios', 'Materas', 'Decoración', 'Católico'] as const

export type Product = {
  id: string
  name: string
  category: (typeof productCategories)[number]
  description: string
  image: string
}

export const products: Product[] = [
  { id: 'portallaves', name: 'Portallaves Tepeyac', category: 'Portallaves', description: 'Diseño personalizado para darle estilo a tu hogar.', image: portallavesPiece },
  { id: 'portallaves-hogar', name: 'Portallaves dulce hogar', category: 'Portallaves', description: 'Detalles hechos a mano para darle personalidad a tus rincones.', image: portallaves1Image },
  { id: 'portallaves-buhos', name: 'Portallaves de búhos', category: 'Portallaves', description: 'Una familia de búhos pintados a mano para recibirte en casa.', image: portallaverosImage },
  { id: 'sombrero', name: 'Sombrero pintado', category: 'Accesorios', description: 'Sombreros personalizados con diseños que representan cultura.', image: sombreroPiece },
  { id: 'aretes-ondas', name: 'Aretes de ondas', category: 'Accesorios', description: 'Aretes pintados a mano con color y movimiento.', image: aretesImage },
  { id: 'aretes-geometricos', name: 'Aretes geométricos', category: 'Accesorios', description: 'Aretes pintados a mano con figuras geométricas.', image: aretes2Image },
  { id: 'matera', name: 'Matera artesanal', category: 'Materas', description: 'Un detalle pequeño ideal para un presente.', image: materaPiece },
  { id: 'matera-pintada', name: 'Matera personalizada', category: 'Materas', description: 'Tus personajes favoritos pintados para acompañar tus plantas.', image: matera2Image },
  { id: 'matera-ciclista', name: 'Matera colgante ciclista', category: 'Materas', description: 'Un hogar especial para tus plantas, creado con paciencia y amor.', image: materaColgante2Image },
  { id: 'matera-amigos', name: 'Matera colgante Snoopy', category: 'Materas', description: 'Una matera colgante con un mensaje para recordar a quien quieres.', image: materaColgante3Image },
  { id: 'vela', name: 'Portavela de piedras', category: 'Decoración', description: 'Piedras pintadas punto a punto para iluminar tus espacios.', image: velaImage },
  { id: 'juego', name: 'Triqui en fique', category: 'Decoración', description: 'Abejas contra mariquitas en un triqui para llevar a todas partes.', image: juegoImage },
  { id: 'juego-madera', name: 'Triqui en madera', category: 'Decoración', description: 'El clásico triqui sobre madera, con piedras pintadas como fichas.', image: juego2Image },
  { id: 'tetera', name: 'Juego de té miniatura', category: 'Decoración', description: 'Tetera y pocillos en miniatura decorados a mano.', image: teteraImage },
  { id: 'virgen', name: 'Virgen decorativa', category: 'Católico', description: 'Una pieza artesanal hecha para acompañar espacios especiales con calidez y detalle.', image: virgenPiece },
  { id: 'virgen-piedra', name: 'Virgen en piedra', category: 'Católico', description: 'La Virgen de Guadalupe pintada a mano sobre piedra.', image: virgenPiedraImage },
  { id: 'virgen-punto', name: 'Virgen en punto de cruz', category: 'Católico', description: 'Una imagen de la Virgen bordada puntada a puntada.', image: virgenPuntoImage },
]

export const handmadeLogo = logoHilosDeAmor

export type Work = { title: string; service: string; src: string; width: number; height: number; alt: string }

const tinte1: Work = { title: 'Iluminaciones', service: 'Color', src: tinte1Photo, width: 864, height: 1149, alt: 'Cabello largo con iluminaciones doradas sobre base castaña' }
const tinte2: Work = { title: 'Degradado en V', service: 'Color y corte', src: tinte2Photo, width: 576, height: 1024, alt: 'Coloración degradada de castaño a rubio con corte en V' }
const tinte3: Work = { title: 'Reflejos ceniza', service: 'Color', src: tinte3Photo, width: 864, height: 1149, alt: 'Melena muy larga con reflejos ceniza sobre base oscura' }
const tinte4: Work = { title: 'Borgoña', service: 'Color', src: tinte4Photo, width: 855, height: 1140, alt: 'Cabello largo teñido en tono borgoña violáceo' }
const alisado: Work = { title: 'Alisado', service: 'Cuidado capilar', src: alisadoPhoto, width: 864, height: 1149, alt: 'Cabello largo, oscuro y liso con brillo después de un alisado' }
const peinado: Work = { title: 'Recogido', service: 'Peinado', src: peinadoPhoto, width: 864, height: 1149, alt: 'Peinado recogido con ondas, trenzas y mechones sueltos' }

/** Trabajos del salón, en el orden del visor de fotos. */
export const works: readonly Work[] = [tinte4, peinado, tinte1, alisado, tinte2, tinte3]

export type ServiceCategory = { id: string; name: string; icon: IconName; services: readonly string[] }

export const serviceCategories: readonly ServiceCategory[] = [
  { id: 'unas', name: 'Uñas', icon: 'nail', services: ['Manicure y Pedicure tradicional'] },
  { id: 'cabello', name: 'Cabello', icon: 'scissors', services: ['Corte dama y caballero', 'Cepillados', 'Planchado', 'Alisado permanente', 'Tintes', 'Iluminaciones', 'Balayage', 'Peinados para toda ocasión', 'Repolarización', 'Tratamientos capilares'] },
  { id: 'facial', name: 'Cuidado facial', icon: 'sparkle', services: ['Depilación en cera', 'Visajismo y diseño de cejas', 'Maquillaje', 'Hidralips', 'Limpieza facial'] },
  { id: 'cejas-pestanas', name: 'Cejas y pestañas', icon: 'lashes', services: ['Lifting de pestañas', 'Laminado de cejas', 'Sombreado de cejas con henna'] },
]

/** Palabras de «Especialidad en…» en la presentación. */
export const specialties = ['coloración', 'cuidado capilar', 'estilismo', 'maquillaje', 'manicure y pedicure', 'cejas y pestañas', 'hidralips'] as const

/** Foto de Alejandra para «Sobre mí»: importa la imagen (vertical 4:5, p. ej. 1200×1500) y asígnala aquí. */
export const aboutPhoto: string = ''

/** Galería de manualidades. El orden define su lugar en la composición. */
export const craftPieces = [
  { title: 'Virgen decorativa', src: virgenPiece, width: 825, height: 1100, alt: 'Virgen de Guadalupe pintada sobre madera rústica' },
  { title: 'Sombrero pintado', src: sombreroPiece, width: 1100, height: 617, alt: 'Sombrero pintado con la basílica de Guadalupe' },
  { title: 'Matera artesanal', src: materaPiece, width: 1100, height: 825, alt: 'Matera amarilla pintada a mano' },
  { title: 'Portallaves Tepeyac', src: portallavesPiece, width: 825, height: 1100, alt: 'Portallaves Tepeyac con piedras pintadas como casas' },
] as const
