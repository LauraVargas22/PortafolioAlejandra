import whatsappLogo from '../assets/whatsapp.svg'
import { whatsAppLinkProps } from '../contact'

/** Botón flotante persistente. Se oculta por CSS mientras hay un menú o una vista ampliada abierta. */
export function WhatsAppFloat() {
  return <aside className="wa-float" aria-label="Contacto rápido">
    <a className="wa-button" {...whatsAppLinkProps} aria-label="¡Hablemos por WhatsApp! (se abre en una pestaña nueva)">
      <img src={whatsappLogo} alt="" width="30" height="30" />
    </a>
    <span className="wa-tooltip" aria-hidden="true">¡Hablemos por WhatsApp!</span>
  </aside>
}
