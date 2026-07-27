import { Link } from 'react-router-dom'
import { whatsappUrl } from '../api'
import type { SiteConfig } from '../types'

interface HeaderProps {
  config: SiteConfig
}

export function Header({ config }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand" aria-label={`${config.brandName} — início`}>
          <span className="brand__mark" aria-hidden="true" />
          <span className="brand__text">
            <strong>{config.brandName}</strong>
            <span>{config.tagline}</span>
          </span>
        </Link>

        <nav className="nav" aria-label="Navegação principal">
          <a href="#mapa">Mapa</a>
          <a href="#ranking">Ranking</a>
          <a href="#links">Links</a>
          <a href="#cadastros">Cadastros</a>
          <a href="#eventos">Eventos</a>
        </nav>

        <div className="header-actions">
          <a
            className="btn btn--whatsapp btn--sm"
            href={whatsappUrl(config.whatsappNumber, config.whatsappDefaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  )
}
