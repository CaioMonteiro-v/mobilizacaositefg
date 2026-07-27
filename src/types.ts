export interface Mobilizador {
  id: string
  nome: string
  codigo: string
  cidade: string
  totalCadastros: number
}

export interface Cadastro {
  id: string
  nomeCompleto: string
  telefone: string
  dataHora: string
  mobilizadorId: string
  mobilizadorNome: string
  cidade: string
  lat: number
  lng: number
}

export interface Evento {
  id: string
  nome: string
  data: string
  hora: string
  local: string
  descricao: string
}

export interface HeatPoint {
  lat: number
  lng: number
  intensity: number
  cidade: string
  total: number
}

export interface DashboardStats {
  totalCadastros: number
  totalMobilizadores: number
  totalCidades: number
  totalEventos: number
}

export interface SiteConfig {
  whatsappNumber: string
  whatsappDefaultMessage: string
  brandName: string
  tagline: string
}
