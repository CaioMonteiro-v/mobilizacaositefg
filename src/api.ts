import type {
  Cadastro,
  DashboardStats,
  Evento,
  HeatPoint,
  Mobilizador,
  MunicipioDetalhe,
  SiteConfig,
} from './types'

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
    ...init,
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error((body as { error?: string }).error || 'Erro na requisição')
  }
  return res.json() as Promise<T>
}

export const api = {
  config: () => request<SiteConfig>('/api/config'),
  stats: () => request<DashboardStats>('/api/stats'),
  heatmap: () =>
    request<{
      points: HeatPoint[]
      raw: { lat: number; lng: number; intensity: number; cidade: string }[]
      bounds: { center: [number, number]; zoom: number }
    }>('/api/heatmap'),
  ranking: () => request<Mobilizador[]>('/api/ranking'),
  mobilizadores: () => request<Mobilizador[]>('/api/mobilizadores'),
  mobilizadorByCodigo: (codigo: string) =>
    request<Mobilizador>(`/api/mobilizadores/${codigo}`),
  municipio: (cidade: string) =>
    request<MunicipioDetalhe>(`/api/municipios/${encodeURIComponent(cidade)}`),
  municipios: () => request<MunicipioDetalhe[]>('/api/municipios'),
  criarMobilizador: (payload: {
    nome: string
    cidade?: string
    codigo?: string
  }) =>
    request<Mobilizador>('/api/mobilizadores', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  cadastros: (params?: { mobilizadorId?: string; q?: string }) => {
    const qs = new URLSearchParams()
    if (params?.mobilizadorId) qs.set('mobilizadorId', params.mobilizadorId)
    if (params?.q) qs.set('q', params.q)
    const suffix = qs.toString() ? `?${qs}` : ''
    return request<Cadastro[]>(`/api/cadastros${suffix}`)
  },
  criarCadastro: (payload: {
    nomeCompleto: string
    telefone: string
    codigoMobilizador?: string
    cidade?: string
  }) =>
    request<Cadastro>('/api/cadastros', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  eventos: () => request<Evento[]>('/api/eventos'),
  cidades: () => request<string[]>('/api/cidades'),
}

/** Aceita link curto (bit.ly) ou número; mensagem opcional só se for wa.me */
export function whatsappUrl(linkOrPhone: string, message?: string) {
  const value = linkOrPhone.trim()
  if (/^https?:\/\//i.test(value) || value.includes('bit.ly') || value.includes('/')) {
    const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`
    return withProtocol
  }
  const digits = value.replace(/\D/g, '')
  const base = `https://wa.me/${digits}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export function mobilizadorLink(codigo: string, origin = window.location.origin) {
  return `${origin}/cadastro/${codigo}`
}
