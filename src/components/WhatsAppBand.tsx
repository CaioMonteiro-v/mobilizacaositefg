import { whatsappUrl } from '../api'
import type { SiteConfig } from '../types'

interface WhatsAppBandProps {
  config: SiteConfig
}

export function WhatsAppBand({ config }: WhatsAppBandProps) {
  return (
    <section className="container" aria-labelledby="whats-title">
      <div className="whats-band">
        <div>
          <h2 id="whats-title">Conectados pelo WhatsApp</h2>
          <p>
            Tire dúvidas, receba orientações e compartilhe links de cadastro
            diretamente com a equipe. Acesse pelo nosso canal:{' '}
            <strong>bit.ly/FalaFabio</strong>
          </p>
        </div>
        <a
          className="btn btn--whatsapp"
          href={whatsappUrl(config.whatsappLink)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Abrir conversa
        </a>
      </div>
    </section>
  )
}
