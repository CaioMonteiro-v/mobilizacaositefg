import type { Cadastro, Evento, Mobilizador, SiteConfig } from '../src/types.js'

export const siteConfig: SiteConfig = {
  brandName: 'Fabio Garcia',
  tagline: 'Mobilização Digital',
  whatsappNumber: '5565999999999',
  whatsappDefaultMessage:
    'Olá! Vim pelo site de Mobilização Digital do Fabio Garcia e gostaria de conversar.',
}

/** Principais municípios de Mato Grosso com coordenadas aproximadas */
export const cidadesMT: Record<string, { lat: number; lng: number }> = {
  Cuiabá: { lat: -15.601, lng: -56.0978 },
  'Várzea Grande': { lat: -15.6467, lng: -56.1326 },
  Rondonópolis: { lat: -16.4673, lng: -54.6372 },
  Sinop: { lat: -11.8609, lng: -55.5091 },
  'Tangará da Serra': { lat: -14.6229, lng: -57.4934 },
  Cáceres: { lat: -16.0764, lng: -57.6818 },
  Sorriso: { lat: -12.5428, lng: -55.7211 },
  'Lucas do Rio Verde': { lat: -13.0589, lng: -55.9042 },
  'Barra do Garças': { lat: -15.8903, lng: -52.2567 },
  'Primavera do Leste': { lat: -15.5562, lng: -54.2968 },
  'Alta Floresta': { lat: -9.8756, lng: -56.0861 },
  'Nova Mutum': { lat: -13.8378, lng: -56.0744 },
  'Pontes e Lacerda': { lat: -15.226, lng: -59.335 },
  'Água Boa': { lat: -14.051, lng: -52.160 },
  Colíder: { lat: -10.8128, lng: -55.4508 },
}

export const mobilizadoresSeed: Mobilizador[] = [
  { id: 'm1', nome: 'Ana Beatriz Souza', codigo: 'ana-beatriz', cidade: 'Cuiabá', totalCadastros: 0 },
  { id: 'm2', nome: 'Carlos Eduardo Lima', codigo: 'carlos-lima', cidade: 'Várzea Grande', totalCadastros: 0 },
  { id: 'm3', nome: 'Mariana Costa', codigo: 'mariana-costa', cidade: 'Rondonópolis', totalCadastros: 0 },
  { id: 'm4', nome: 'Pedro Henrique Alves', codigo: 'pedro-alves', cidade: 'Sinop', totalCadastros: 0 },
  { id: 'm5', nome: 'Juliana Ferreira', codigo: 'juliana-ferreira', cidade: 'Tangará da Serra', totalCadastros: 0 },
  { id: 'm6', nome: 'Rafael Mendes', codigo: 'rafael-mendes', cidade: 'Sorriso', totalCadastros: 0 },
  { id: 'm7', nome: 'Camila Rocha', codigo: 'camila-rocha', cidade: 'Lucas do Rio Verde', totalCadastros: 0 },
  { id: 'm8', nome: 'Lucas Martins', codigo: 'lucas-martins', cidade: 'Cáceres', totalCadastros: 0 },
]

const nomes = [
  'Maria Silva',
  'João Oliveira',
  'Fernanda Santos',
  'Bruno Carvalho',
  'Patrícia Gomes',
  'André Ribeiro',
  'Larissa Dias',
  'Gustavo Nunes',
  'Aline Barbosa',
  'Felipe Araujo',
  'Renata Pinto',
  'Thiago Moreira',
  'Bruna Teixeira',
  'Diego Souza',
  'Vanessa Lopes',
  'Rodrigo Cunha',
  'Amanda Vieira',
  'Marcelo Freitas',
  'Isabela Cardoso',
  'Paulo Henrique',
]

function jitter(base: number, amount = 0.08) {
  return base + (Math.random() - 0.5) * amount
}

function phone(i: number) {
  const ddd = ['65', '66', '64'][i % 3]
  const rest = String(900000000 + i * 137).slice(0, 9)
  return `+55 ${ddd} ${rest.slice(0, 5)}-${rest.slice(5)}`
}

export function buildCadastrosSeed(mobilizadores: Mobilizador[]): Cadastro[] {
  const cadastros: Cadastro[] = []
  const weights = [28, 22, 18, 14, 12, 10, 8, 7]

  mobilizadores.forEach((mob, mi) => {
    const count = weights[mi] ?? 5
    const cidadeBase = cidadesMT[mob.cidade] ?? cidadesMT.Cuiabá
    const extraCidades = Object.keys(cidadesMT)

    for (let i = 0; i < count; i++) {
      const useHome = Math.random() > 0.35
      const cidade = useHome
        ? mob.cidade
        : extraCidades[Math.floor(Math.random() * extraCidades.length)]
      const coords = cidadesMT[cidade] ?? cidadeBase
      const daysAgo = Math.floor(Math.random() * 21)
      const hours = Math.floor(Math.random() * 14) + 7
      const mins = Math.floor(Math.random() * 60)
      const date = new Date()
      date.setDate(date.getDate() - daysAgo)
      date.setHours(hours, mins, 0, 0)

      cadastros.push({
        id: `c-${mi}-${i}`,
        nomeCompleto: nomes[(mi * 3 + i) % nomes.length],
        telefone: phone(mi * 40 + i),
        dataHora: date.toISOString(),
        mobilizadorId: mob.id,
        mobilizadorNome: mob.nome,
        cidade,
        lat: jitter(coords.lat),
        lng: jitter(coords.lng),
      })
    }

    mob.totalCadastros = count
  })

  return cadastros.sort(
    (a, b) => new Date(b.dataHora).getTime() - new Date(a.dataHora).getTime(),
  )
}

export const eventosSeed: Evento[] = [
  {
    id: 'e1',
    nome: 'Encontro de Lideranças — Região Metropolitana',
    data: '2026-08-08',
    hora: '19:00',
    local: 'Cuiabá — Centro de Convenções',
    descricao:
      'Reunião acolhedora para alinhar estratégias de mobilização, compartilhar resultados e fortalecer a rede local.',
  },
  {
    id: 'e2',
    nome: 'Café com Mobilizadores — Norte do MT',
    data: '2026-08-15',
    hora: '09:30',
    local: 'Sinop — Espaço Comunitário',
    descricao:
      'Momento leve para troca de experiências, treinamento de cadastro e geração de links personalizados.',
  },
  {
    id: 'e3',
    nome: 'Mutirão Digital — Vale do Araguaia',
    data: '2026-08-22',
    hora: '14:00',
    local: 'Barra do Garças — Praça Central',
    descricao:
      'Ação presencial com foco em cadastros, escuta ativa e conexão via WhatsApp com a equipe.',
  },
  {
    id: 'e4',
    nome: 'Formação Online: Como conversar com carinho',
    data: '2026-09-02',
    hora: '20:00',
    local: 'Online — link enviado pelo WhatsApp',
    descricao:
      'Oficina prática sobre abordagem acolhedora, uso dos links rastreáveis e boas práticas de mobilização digital.',
  },
]
