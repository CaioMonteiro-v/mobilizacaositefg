import { whatsappUrl } from '../api'
import type { SiteConfig } from '../types'

interface HeroProps {
  config: SiteConfig
}

export function Hero({ config }: HeroProps) {
  return (
    <section className="hero" aria-labelledby="hero-brand">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__float" aria-hidden="true" />
      <div className="container hero__content">
        <h1 id="hero-brand" className="hero__brand">
          {config.brandName}
        </h1>
        <p className="hero__tag">{config.tagline}</p>
        <p className="hero__lead">
          Uma rede delicada e eficiente para acompanhar cadastros, lideranças e
          eventos em Mato Grosso — com carinho pela Bianca e por cada pessoa que
          se conecta.
        </p>
        <div className="hero__cta">
          <a className="btn btn--primary" href="#mapa">
            Ver mapa de calor
          </a>
          <a
            className="btn btn--whatsapp"
            href={whatsappUrl(config.whatsappNumber, config.whatsappDefaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
