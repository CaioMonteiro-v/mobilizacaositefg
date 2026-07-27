import { useCallback, useEffect, useState } from 'react'
import { api } from '../api'
import type {
  Cadastro,
  DashboardStats,
  Evento,
  HeatPoint,
  Mobilizador,
  SiteConfig,
} from '../types'
import { CadastrosTable } from '../components/CadastrosTable'
import { EventosList } from '../components/EventosList'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { HeatMap } from '../components/HeatMap'
import { Hero } from '../components/Hero'
import { LinkGenerator } from '../components/LinkGenerator'
import { Ranking } from '../components/Ranking'
import { WhatsAppBand } from '../components/WhatsAppBand'

const defaultConfig: SiteConfig = {
  brandName: 'Fabio Garcia',
  tagline: 'Mobilização Digital',
  whatsappLink: 'https://bit.ly/FalaFabio',
  whatsappDefaultMessage:
    'Olá! Vim pelo site de Mobilização Digital do Fabio Garcia e gostaria de conversar.',
}

export function HomePage() {
  const [config, setConfig] = useState<SiteConfig>(defaultConfig)
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [ranking, setRanking] = useState<Mobilizador[]>([])
  const [cadastros, setCadastros] = useState<Cadastro[]>([])
  const [eventos, setEventos] = useState<Evento[]>([])
  const [cidades, setCidades] = useState<string[]>([])
  const [heat, setHeat] = useState<{
    points: HeatPoint[]
    raw: { lat: number; lng: number; intensity: number; cidade: string }[]
    center: [number, number]
    zoom: number
  } | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    try {
      setError('')
      const [cfg, st, heatData, rank, cads, evs, cids] = await Promise.all([
        api.config(),
        api.stats(),
        api.heatmap(),
        api.ranking(),
        api.cadastros(),
        api.eventos(),
        api.cidades(),
      ])
      setConfig(cfg)
      setStats(st)
      setHeat({
        points: heatData.points,
        raw: heatData.raw,
        center: heatData.bounds.center,
        zoom: heatData.bounds.zoom,
      })
      setRanking(rank)
      setCadastros(cads)
      setEventos(evs)
      setCidades(cids)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Não foi possível carregar os dados. Verifique se a API está rodando.',
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  async function handleMobilizadorCreated() {
    const [rank, st] = await Promise.all([api.ranking(), api.stats()])
    setRanking(rank)
    setStats(st)
  }

  return (
    <div className="app-shell">
      <Header config={config} />
      <main>
        <Hero config={config} />

        {stats && (
          <div className="container stats-row">
            <div className="panel stat">
              <strong>{stats.totalCadastros}</strong>
              <span>Cadastros</span>
            </div>
            <div className="panel stat">
              <strong>{stats.totalMobilizadores}</strong>
              <span>Lideranças</span>
            </div>
            <div className="panel stat">
              <strong>{stats.totalCidades}</strong>
              <span>Cidades no MT</span>
            </div>
            <div className="panel stat">
              <strong>{stats.totalEventos}</strong>
              <span>Eventos</span>
            </div>
          </div>
        )}

        {loading && <p className="loading">Carregando a rede com carinho…</p>}
        {error && (
          <div className="container">
            <div className="alert alert--err">{error}</div>
          </div>
        )}

        <section id="mapa" className="section">
          <div className="container">
            <div className="section__head">
              <h2>Mapa de calor — Mato Grosso</h2>
              <p>
                Visualize onde os cadastros se concentram. Clique em um município
                para ver o coordenador geral, lideranças ativas e inativas.
              </p>
            </div>
            {heat && (
              <HeatMap
                raw={heat.raw}
                points={heat.points}
                center={heat.center}
                zoom={heat.zoom}
              />
            )}
          </div>
        </section>

        <section id="ranking" className="section" style={{ paddingTop: 0 }}>
          <div className="container split-panels">
            <div>
              <div className="section__head">
                <h2>Ranking de lideranças</h2>
                <p>
                  Quem mais cadastrou números na rede. Um incentivo gentil para
                  seguir mobilizando com presença e cuidado.
                </p>
              </div>
              <Ranking items={ranking} />
            </div>
            <div id="links">
              <div className="section__head">
                <h2>Links parametrizados</h2>
                <p>
                  Gere um link único para cada mobilizador e acompanhe a origem
                  de cada cadastro.
                </p>
              </div>
              <LinkGenerator
                config={config}
                cidades={cidades}
                onCreated={handleMobilizadorCreated}
              />
            </div>
          </div>
        </section>

        <WhatsAppBand config={config} />

        <section id="cadastros" className="section">
          <div className="container">
            <div className="section__head">
              <h2>Registro de cadastros</h2>
              <p>
                Detalhes de cada pessoa cadastrada: nome, telefone, data/hora e
                total associado à liderança responsável.
              </p>
            </div>
            <CadastrosTable cadastros={cadastros} mobilizadores={ranking} />
          </div>
        </section>

        <section id="eventos" className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="section__head">
              <h2>Lista de eventos</h2>
              <p>
                Encontros, mutirões e formações para fortalecer a mobilização
                digital em todo o estado.
              </p>
            </div>
            <EventosList eventos={eventos} />
          </div>
        </section>
      </main>
      <Footer config={config} />
    </div>
  )
}
