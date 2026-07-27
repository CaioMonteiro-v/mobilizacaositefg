import { type FormEvent, useMemo, useState } from 'react'
import { api, mobilizadorLink, whatsappUrl } from '../api'
import type { Mobilizador, SiteConfig } from '../types'

interface LinkGeneratorProps {
  config: SiteConfig
  cidades: string[]
  onCreated: (m: Mobilizador) => void
}

export function LinkGenerator({ config, cidades, onCreated }: LinkGeneratorProps) {
  const [nome, setNome] = useState('')
  const [cidade, setCidade] = useState(cidades[0] || 'Cuiabá')
  const [codigo, setCodigo] = useState('')
  const [created, setCreated] = useState<Mobilizador | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const link = useMemo(
    () => (created ? mobilizadorLink(created.codigo) : ''),
    [created],
  )

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const mob = await api.criarMobilizador({
        nome,
        cidade,
        codigo: codigo || undefined,
      })
      setCreated(mob)
      onCreated(mob)
      setNome('')
      setCodigo('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível gerar o link')
    } finally {
      setLoading(false)
    }
  }

  async function copyLink() {
    if (!link) return
    await navigator.clipboard.writeText(link)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shareMessage = created
    ? `Olá! Sou ${created.nome}, mobilizador(a) da rede Fabio Garcia. Cadastre-se pelo meu link: ${link}`
    : ''

  return (
    <div className="panel panel-pad">
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-grid form-grid--2">
          <div className="field">
            <label htmlFor="mob-nome">Nome da liderança</label>
            <input
              id="mob-nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex.: Ana Beatriz Souza"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="mob-cidade">Cidade base</label>
            <select
              id="mob-cidade"
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
            >
              {cidades.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="mob-codigo">Código do link (opcional)</label>
          <input
            id="mob-codigo"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            placeholder="Ex.: ana-beatriz"
          />
        </div>
        <button className="btn btn--primary" type="submit" disabled={loading}>
          {loading ? 'Gerando…' : 'Gerar link parametrizado'}
        </button>
      </form>

      <p className="hint">
        Cada link é único e rastreável: cadastros feitos por ele entram no ranking
        dessa liderança.
      </p>

      {error && <div className="alert alert--err">{error}</div>}

      {created && (
        <div className="link-result">
          <code>{link}</code>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn--soft btn--sm" onClick={copyLink}>
              {copied ? 'Copiado!' : 'Copiar'}
            </button>
            <a
              className="btn btn--whatsapp btn--sm"
              href={whatsappUrl(config.whatsappNumber, shareMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Enviar no WhatsApp
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
