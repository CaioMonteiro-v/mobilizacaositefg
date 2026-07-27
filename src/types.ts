export interface Mobilizador {
  id: string
  nome: string
  codigo: string
  cidade: string
  totalCadastros: number
  ativo: boolean
  foto?: string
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
  /** Link curto ou URL completa do WhatsApp (ex.: https://bit.ly/FalaFabio) */
  whatsappLink: string
  whatsappDefaultMessage: string
  brandName: string
  tagline: string
}

export interface LiderancaMunicipal {
  nome: string
  ativo: boolean
  papel: 'coordenador' | 'lideranca' | 'mobilizador'
  totalCadastros: number
  codigo?: string
  foto: string
}

export interface MunicipioDetalhe {
  cidade: string
  lat: number
  lng: number
  regiao: string
  coordenadorGeral: string
  coordenadorFoto: string
  capa: string
  observacoes: string
  totalCadastros: number
  totalAtivos: number
  totalInativos: number
  liderancas: LiderancaMunicipal[]
}
