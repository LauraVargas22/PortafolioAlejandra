const WHATSAPP_NUMBER = '573103497078'
const WHATSAPP_MESSAGE = '¡Hola! Vi tu portafolio profesional y me gustaría recibir información sobre tus servicios de peluquería y agendar una cita.'

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

/** Atributos comunes de todo enlace a WhatsApp: abre la app en móvil y WhatsApp Web/Desktop en computador. */
export const whatsAppLinkProps = { href: WHATSAPP_URL, target: '_blank', rel: 'noopener noreferrer' } as const

export const PHONE = { label: '310 349 70 78', href: 'tel:+573103497078' } as const
export const EMAIL = 'alejarojaspersonal@gmail.com'
export const INSTAGRAM = { label: '@mrojasbecerra', href: 'https://www.instagram.com/mrojasbecerra?exln=MTc3dmFreWZiejNjMg==' } as const
/** Pega aquí la dirección de la página de Facebook; mientras esté vacía, el enlace no se muestra. */
export const FACEBOOK_URL: string = ''
