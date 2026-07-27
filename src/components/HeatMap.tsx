import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet.heat'
import { api } from '../api'
import type { HeatPoint, MunicipioDetalhe } from '../types'
import { MunicipioPanel } from './MunicipioPanel'

type HeatFactory = (
  latlngs: [number, number, number][],
  options?: {
    minOpacity?: number
    maxZoom?: number
    max?: number
    radius?: number
    blur?: number
    gradient?: Record<number, string>
  },
) => L.Layer

const createHeatLayer = (L as unknown as { heatLayer: HeatFactory }).heatLayer

interface HeatMapProps {
  raw: { lat: number; lng: number; intensity: number; cidade: string }[]
  points: HeatPoint[]
  center: [number, number]
  zoom: number
}

export function HeatMap({ raw, points, center, zoom }: HeatMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const instanceRef = useRef<L.Map | null>(null)
  const [selected, setSelected] = useState<MunicipioDetalhe | null>(null)
  const [loadingCity, setLoadingCity] = useState<string | null>(null)
  const [error, setError] = useState('')

  async function openMunicipio(cidade: string) {
    setLoadingCity(cidade)
    setError('')
    try {
      const detalhe = await api.municipio(cidade)
      setSelected(detalhe)
      requestAnimationFrame(() => {
        document
          .getElementById('municipio-detalhe')
          ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      })
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Não foi possível carregar o município',
      )
    } finally {
      setLoadingCity(null)
    }
  }

  useEffect(() => {
    if (!mapRef.current || instanceRef.current) return

    const map = L.map(mapRef.current, {
      scrollWheelZoom: false,
      zoomControl: true,
    }).setView(center, zoom)

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 18,
    }).addTo(map)

    const heatData: [number, number, number][] = raw.map((p) => [
      p.lat,
      p.lng,
      p.intensity,
    ])

    createHeatLayer(heatData, {
      radius: 28,
      blur: 22,
      maxZoom: 10,
      max: 1,
      gradient: {
        0.2: '#c5ddd2',
        0.45: '#e8a8b2',
        0.7: '#d48490',
        1: '#c26b78',
      },
    }).addTo(map)

    points.forEach((p) => {
      const marker = L.circleMarker([p.lat, p.lng], {
        radius: Math.min(14, Math.max(6, 5 + p.total * 0.25)),
        color: '#c26b78',
        weight: 1.5,
        fillColor: '#f5d0d6',
        fillOpacity: 0.65,
        className: 'municipio-marker',
      })
      marker.bindTooltip(
        `<strong>${p.cidade}</strong><br/>${p.total} cadastro${p.total === 1 ? '' : 's'} · clique para detalhes`,
        { direction: 'top', opacity: 0.95 },
      )
      marker.on('click', () => {
        void openMunicipio(p.cidade)
      })
      marker.addTo(map)
    })

    instanceRef.current = map

    const onResize = () => map.invalidateSize()
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      map.remove()
      instanceRef.current = null
    }
    // openMunicipio is stable enough for mount-only map init
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [raw, points, center, zoom])

  const topCities = [...points].slice(0, 8)

  return (
    <div>
      <div className="map-layout">
        <div className="map-wrap">
          <div
            ref={mapRef}
            className="map-canvas"
            role="img"
            aria-label="Mapa de calor de Mato Grosso"
          />
          <div className="map-legend">
            <span className="map-legend__swatch">
              <span className="map-legend__dot" style={{ background: '#c5ddd2' }} />
              Poucos cadastros
            </span>
            <span className="map-legend__swatch">
              <span className="map-legend__dot" style={{ background: '#e8a8b2' }} />
              Moderado
            </span>
            <span className="map-legend__swatch">
              <span className="map-legend__dot" style={{ background: '#c26b78' }} />
              Alta concentração
            </span>
            <span>Clique no município para ver coordenador e lideranças</span>
          </div>
        </div>

        {selected ? (
          <MunicipioPanel detalhe={selected} onClose={() => setSelected(null)} />
        ) : (
          <div className="municipio-panel panel municipio-panel--placeholder">
            <h3>Perfil do município</h3>
            <p>
              Clique em um ponto do mapa de calor para ver a capa da cidade, a
              foto do coordenador geral e as lideranças ativas e inativas —
              como em Colíder com o coordenador Ogeda.
            </p>
            {loadingCity && (
              <p className="hint">Carregando {loadingCity}…</p>
            )}
            {error && <div className="alert alert--err">{error}</div>}
          </div>
        )}
      </div>

      <div className="city-chips" aria-label="Municípios">
        {topCities.map((c, i) => (
          <button
            key={c.cidade}
            type="button"
            className={`city-chip${i < 3 ? ' city-chip--hot' : ''}${
              selected?.cidade === c.cidade ? ' city-chip--selected' : ''
            }`}
            onClick={() => void openMunicipio(c.cidade)}
          >
            {c.cidade}: {c.total}
          </button>
        ))}
      </div>
    </div>
  )
}
