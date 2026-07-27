import { type FormEvent, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api, whatsappUrl } from '../api'
import type { Mobilizador, SiteConfig } from '../types'

const defaultConfig: SiteConfig = {
  brandName: 'Fabio Garcia',
  tagline: 'Mobilização Digital',
  whatsappNumber: '5565999999999',
  whatsappDefaultMessage:
    'Olá! Acabei de me cadastrar na mobilização digital do Fabio Garcia.',
}

export function CadastroPage() {
  const { codigo } = useParams<{ codigo: string }>()
  const [config, setConfig] = useState<SiteConfig>(defaultConfig)
  const [mobilizador, setMobilizador] = useState<Mobilizador | null>(null)
  const [cidades, setCidades] = useState<string[]>([])
  const [nomeCompleto, setNomeCompleto] = useState('')
  const [telefone, setTelefone] = useState('')
  const [cidade, setCidade] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    async function init() {
      try {
        const [cfg, cids] = await Promise.all([api.config(), api.cidades()])
        setConfig(cfg)
        setCidades(cids)
        if (codigo) {
          const mob = await api.mobilizadorByCodigo(codigo)
          setMobilizador(mob)
          setCidade(mob.cidade)
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Link inválido ou indisponível',
        )
      } finally {
        setLoading(false)
      }
    }
    void init()
  }, [codigo])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!codigo) return
    setSubmitting(true)
    setError('')
    try {
      await api.criarCadastro({
        nomeCompleto,
        telefone,
        codigoMobilizador: codigo,
        cidade,
      })
      setDone(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Falha ao cadastrar')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="public-page">
        <p className="loading">Preparando seu cadastro…</p>
      </div>
    )
  }

  return (
    <div className="public-page">
      <div className="panel public-card">
        <p className="eyebrow">{config.brandName}</p>
        <h1>{config.tagline}</h1>

        {!mobilizador && !done && (
          <>
            <p className="lead">
              Não encontramos este link de mobilização. Peça um novo link à sua
              liderança ou fale conosco no WhatsApp.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link className="btn btn--ghost" to="/">
                Voltar ao site
              </Link>
              <a
                className="btn btn--whatsapp"
                href={whatsappUrl(
                  config.whatsappNumber,
                  config.whatsappDefaultMessage,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </>
        )}

        {mobilizador && !done && (
          <>
            <p className="lead">
              Você foi convidado(a) por <strong>{mobilizador.nome}</strong>.
              Preencha com carinho — seu número fortalece a rede em Mato Grosso.
            </p>
            <form className="form-grid" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="nome">Nome completo</label>
                <input
                  id="nome"
                  value={nomeCompleto}
                  onChange={(e) => setNomeCompleto(e.target.value)}
                  required
                  placeholder="Seu nome completo"
                />
              </div>
              <div className="field">
                <label htmlFor="telefone">Número de telefone</label>
                <input
                  id="telefone"
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                  required
                  placeholder="(65) 99999-9999"
                  inputMode="tel"
                />
              </div>
              <div className="field">
                <label htmlFor="cidade">Cidade</label>
                <select
                  id="cidade"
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
              <button className="btn btn--primary" type="submit" disabled={submitting}>
                {submitting ? 'Enviando…' : 'Confirmar cadastro'}
              </button>
            </form>
            {error && <div className="alert alert--err">{error}</div>}
          </>
        )}

        {done && (
          <>
            <p className="lead">
              Cadastro realizado com sucesso. Obrigado por fazer parte dessa
              mobilização!
            </p>
            <div className="alert alert--ok">
              Seu número foi associado a {mobilizador?.nome}.
            </div>
            <div
              style={{
                display: 'flex',
                gap: '0.75rem',
                flexWrap: 'wrap',
                marginTop: '1.25rem',
              }}
            >
              <a
                className="btn btn--whatsapp"
                href={whatsappUrl(
                  config.whatsappNumber,
                  `Olá! Acabei de me cadastrar pelo link de ${mobilizador?.nome}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Falar no WhatsApp
              </a>
              <Link className="btn btn--ghost" to="/">
                Conhecer o painel
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
