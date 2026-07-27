import type { SiteConfig } from '../types'

interface FooterProps {
  config: SiteConfig
}

export function Footer({ config }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <strong>{config.brandName}</strong>
          <div>{config.tagline} · Mato Grosso</div>
        </div>
        <div>Feito com cuidado para a Bianca e toda a rede de mobilização.</div>
      </div>
    </footer>
  )
}
