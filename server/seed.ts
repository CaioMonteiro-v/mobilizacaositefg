import type {
  Cadastro,
  Evento,
  Mobilizador,
  MunicipioDetalhe,
  SiteConfig,
} from '../src/types.js'
import { cityCover, personPhoto } from '../src/photos.js'

export const siteConfig: SiteConfig = {
  brandName: 'Fabio Garcia',
  tagline: 'Mobilização Digital',
  whatsappLink: 'https://bit.ly/FalaFabio',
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

export interface MunicipioPerfilSeed {
  cidade: string
  regiao: string
  coordenadorGeral: string
  /** Caminho opcional em /public, ex.: /fotos/ogeda.jpg ou /capas/colider.jpg */
  coordenadorFoto?: string
  capa?: string
  observacoes: string
  liderancas: {
    nome: string
    ativo: boolean
    papel: 'coordenador' | 'lideranca' | 'mobilizador'
    foto?: string
  }[]
}

/** Perfis municipais: coordenador geral + lideranças ativas/inativas */
export const municipiosSeed: MunicipioPerfilSeed[] = [
  {
    cidade: 'Cuiabá',
    regiao: 'Região Metropolitana',
    coordenadorGeral: 'Ana Beatriz Souza',
    observacoes: 'Principal polo de cadastros e articulação da rede no estado.',
    liderancas: [
      { nome: 'Ana Beatriz Souza', ativo: true, papel: 'coordenador' },
      { nome: 'Helena Duarte', ativo: true, papel: 'lideranca' },
      { nome: 'Marcos Vinícius', ativo: true, papel: 'mobilizador' },
      { nome: 'Paula Regina', ativo: false, papel: 'lideranca' },
    ],
  },
  {
    cidade: 'Várzea Grande',
    regiao: 'Região Metropolitana',
    coordenadorGeral: 'Carlos Eduardo Lima',
    observacoes: 'Forte presença em bairros e ações de porta a porta.',
    liderancas: [
      { nome: 'Carlos Eduardo Lima', ativo: true, papel: 'coordenador' },
      { nome: 'Simone Prado', ativo: true, papel: 'lideranca' },
      { nome: 'Everton Dias', ativo: false, papel: 'mobilizador' },
    ],
  },
  {
    cidade: 'Rondonópolis',
    regiao: 'Sul',
    coordenadorGeral: 'Mariana Costa',
    observacoes: 'Rede consolidada com foco em mutirões de fim de semana.',
    liderancas: [
      { nome: 'Mariana Costa', ativo: true, papel: 'coordenador' },
      { nome: 'José Carlos Pinto', ativo: true, papel: 'lideranca' },
      { nome: 'Eliane Rocha', ativo: false, papel: 'lideranca' },
    ],
  },
  {
    cidade: 'Sinop',
    regiao: 'Norte',
    coordenadorGeral: 'Pedro Henrique Alves',
    observacoes: 'Hub de articulação do norte mato-grossense.',
    liderancas: [
      { nome: 'Pedro Henrique Alves', ativo: true, papel: 'coordenador' },
      { nome: 'Tatiane Lopes', ativo: true, papel: 'lideranca' },
      { nome: 'Igor Nascimento', ativo: true, papel: 'mobilizador' },
      { nome: 'Cláudia Menezes', ativo: false, papel: 'mobilizador' },
    ],
  },
  {
    cidade: 'Tangará da Serra',
    regiao: 'Oeste',
    coordenadorGeral: 'Juliana Ferreira',
    observacoes: 'Crescimento constante de cadastros nas últimas semanas.',
    liderancas: [
      { nome: 'Juliana Ferreira', ativo: true, papel: 'coordenador' },
      { nome: 'Ricardo Antunes', ativo: true, papel: 'lideranca' },
      { nome: 'Débora Campos', ativo: false, papel: 'lideranca' },
    ],
  },
  {
    cidade: 'Cáceres',
    regiao: 'Oeste',
    coordenadorGeral: 'Lucas Martins',
    observacoes: 'Atuação próxima à fronteira e comunidades ribeirinhas.',
    liderancas: [
      { nome: 'Lucas Martins', ativo: true, papel: 'coordenador' },
      { nome: 'Fátima Borges', ativo: false, papel: 'lideranca' },
    ],
  },
  {
    cidade: 'Sorriso',
    regiao: 'Norte',
    coordenadorGeral: 'Rafael Mendes',
    observacoes: 'Boa penetração entre jovens e redes digitais locais.',
    liderancas: [
      { nome: 'Rafael Mendes', ativo: true, papel: 'coordenador' },
      { nome: 'Nicole Vargas', ativo: true, papel: 'mobilizador' },
      { nome: 'Anderson Guimarães', ativo: false, papel: 'lideranca' },
    ],
  },
  {
    cidade: 'Lucas do Rio Verde',
    regiao: 'Norte',
    coordenadorGeral: 'Camila Rocha',
    observacoes: 'Equipe enxuta e muito ativa em eventos empresariais.',
    liderancas: [
      { nome: 'Camila Rocha', ativo: true, papel: 'coordenador' },
      { nome: 'Wesley Prado', ativo: true, papel: 'lideranca' },
    ],
  },
  {
    cidade: 'Barra do Garças',
    regiao: 'Araguaia',
    coordenadorGeral: 'Renata Almeida',
    observacoes: 'Ponto estratégico do Vale do Araguaia.',
    liderancas: [
      { nome: 'Renata Almeida', ativo: true, papel: 'coordenador' },
      { nome: 'Hugo Fernandes', ativo: true, papel: 'lideranca' },
      { nome: 'Cristiane Melo', ativo: false, papel: 'mobilizador' },
    ],
  },
  {
    cidade: 'Primavera do Leste',
    regiao: 'Sudeste',
    coordenadorGeral: 'Bruno Teixeira',
    observacoes: 'Prioridade em expansão de lideranças de bairro.',
    liderancas: [
      { nome: 'Bruno Teixeira', ativo: true, papel: 'coordenador' },
      { nome: 'Larissa Pires', ativo: false, papel: 'lideranca' },
    ],
  },
  {
    cidade: 'Alta Floresta',
    regiao: 'Norte Extremo',
    coordenadorGeral: 'Daniela Souza',
    observacoes: 'Cobertura territorial ampla com poucos mobilizadores.',
    liderancas: [
      { nome: 'Daniela Souza', ativo: true, papel: 'coordenador' },
      { nome: 'Otávio Ribeiro', ativo: false, papel: 'mobilizador' },
    ],
  },
  {
    cidade: 'Nova Mutum',
    regiao: 'Norte',
    coordenadorGeral: 'Fábio Correia',
    observacoes: 'Equipe em formação, com potencial de crescimento.',
    liderancas: [
      { nome: 'Fábio Correia', ativo: true, papel: 'coordenador' },
      { nome: 'Michele Santos', ativo: true, papel: 'lideranca' },
      { nome: 'Rogério Lima', ativo: false, papel: 'mobilizador' },
    ],
  },
  {
    cidade: 'Pontes e Lacerda',
    regiao: 'Sudoeste',
    coordenadorGeral: 'Sérgio Barbosa',
    observacoes: 'Articulação regional do extremo oeste.',
    liderancas: [
      { nome: 'Sérgio Barbosa', ativo: true, papel: 'coordenador' },
      { nome: 'Adriana Nogueira', ativo: false, papel: 'lideranca' },
    ],
  },
  {
    cidade: 'Água Boa',
    regiao: 'Araguaia',
    coordenadorGeral: 'Patrícia Ramos',
    observacoes: 'Foco em eventos presenciais e cadastro assistido.',
    liderancas: [
      { nome: 'Patrícia Ramos', ativo: true, papel: 'coordenador' },
      { nome: 'Leandro Costa', ativo: true, papel: 'mobilizador' },
      { nome: 'Inês Carvalho', ativo: false, papel: 'lideranca' },
    ],
  },
  {
    cidade: 'Colíder',
    regiao: 'Norte',
    coordenadorGeral: 'Ogeda',
    coordenadorFoto: '/fotos/ogeda.svg',
    capa: '/capas/colider.svg',
    observacoes:
      'Município sob coordenação geral de Ogeda, com acompanhamento próximo das lideranças locais.',
    liderancas: [
      { nome: 'Ogeda', ativo: true, papel: 'coordenador', foto: '/fotos/ogeda.svg' },
      {
        nome: 'Márcia Oliveira',
        ativo: true,
        papel: 'lideranca',
        foto: '/fotos/marcia-oliveira.svg',
      },
      {
        nome: 'Kleber Souza',
        ativo: true,
        papel: 'mobilizador',
        foto: '/fotos/kleber-souza.svg',
      },
      {
        nome: 'Rosana Pacheco',
        ativo: false,
        papel: 'lideranca',
        foto: '/fotos/rosana-pacheco.svg',
      },
      {
        nome: 'Edson Vieira',
        ativo: false,
        papel: 'mobilizador',
        foto: '/fotos/edson-vieira.svg',
      },
    ],
  },
]

export const mobilizadoresSeed: Mobilizador[] = [
  {
    id: 'm1',
    nome: 'Ana Beatriz Souza',
    codigo: 'ana-beatriz',
    cidade: 'Cuiabá',
    totalCadastros: 0,
    ativo: true,
  },
  {
    id: 'm2',
    nome: 'Carlos Eduardo Lima',
    codigo: 'carlos-lima',
    cidade: 'Várzea Grande',
    totalCadastros: 0,
    ativo: true,
  },
  {
    id: 'm3',
    nome: 'Mariana Costa',
    codigo: 'mariana-costa',
    cidade: 'Rondonópolis',
    totalCadastros: 0,
    ativo: true,
  },
  {
    id: 'm4',
    nome: 'Pedro Henrique Alves',
    codigo: 'pedro-alves',
    cidade: 'Sinop',
    totalCadastros: 0,
    ativo: true,
  },
  {
    id: 'm5',
    nome: 'Juliana Ferreira',
    codigo: 'juliana-ferreira',
    cidade: 'Tangará da Serra',
    totalCadastros: 0,
    ativo: true,
  },
  {
    id: 'm6',
    nome: 'Rafael Mendes',
    codigo: 'rafael-mendes',
    cidade: 'Sorriso',
    totalCadastros: 0,
    ativo: true,
  },
  {
    id: 'm7',
    nome: 'Camila Rocha',
    codigo: 'camila-rocha',
    cidade: 'Lucas do Rio Verde',
    totalCadastros: 0,
    ativo: true,
  },
  {
    id: 'm8',
    nome: 'Lucas Martins',
    codigo: 'lucas-martins',
    cidade: 'Cáceres',
    totalCadastros: 0,
    ativo: true,
  },
  {
    id: 'm9',
    nome: 'Ogeda',
    codigo: 'ogeda-colider',
    cidade: 'Colíder',
    totalCadastros: 0,
    ativo: true,
  },
  {
    id: 'm10',
    nome: 'Márcia Oliveira',
    codigo: 'marcia-colider',
    cidade: 'Colíder',
    totalCadastros: 0,
    ativo: true,
  },
  {
    id: 'm11',
    nome: 'Rosana Pacheco',
    codigo: 'rosana-colider',
    cidade: 'Colíder',
    totalCadastros: 0,
    ativo: false,
  },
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
  const weights = [28, 22, 18, 14, 12, 10, 8, 7, 11, 6, 0]

  mobilizadores.forEach((mob, mi) => {
    if (!mob.ativo && (weights[mi] ?? 0) === 0) {
      mob.totalCadastros = 0
      return
    }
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

export function buildMunicipioDetalhe(
  cidade: string,
  cadastros: Cadastro[],
  mobilizadores: Mobilizador[],
): MunicipioDetalhe | null {
  const coords = cidadesMT[cidade]
  const perfil = municipiosSeed.find(
    (m) => m.cidade.toLowerCase() === cidade.toLowerCase(),
  )
  if (!coords || !perfil) return null

  const totalCadastros = cadastros.filter(
    (c) => c.cidade.toLowerCase() === cidade.toLowerCase(),
  ).length

  const countsByName = new Map<string, number>()
  for (const c of cadastros) {
    if (c.cidade.toLowerCase() !== cidade.toLowerCase()) continue
    countsByName.set(
      c.mobilizadorNome,
      (countsByName.get(c.mobilizadorNome) || 0) + 1,
    )
  }

  const codigoByName = new Map(
    mobilizadores
      .filter((m) => m.cidade.toLowerCase() === cidade.toLowerCase())
      .map((m) => [m.nome, m.codigo] as const),
  )

  const fotoByName = new Map(
    mobilizadores
      .filter((m) => m.cidade.toLowerCase() === cidade.toLowerCase())
      .map((m) => [m.nome, m.foto] as const),
  )

  const liderancas = perfil.liderancas.map((l) => ({
    nome: l.nome,
    ativo: l.ativo,
    papel: l.papel,
    totalCadastros:
      countsByName.get(l.nome) ??
      mobilizadores.find((m) => m.nome === l.nome)?.totalCadastros ??
      0,
    codigo: codigoByName.get(l.nome),
    foto: personPhoto(l.nome, l.foto || fotoByName.get(l.nome)),
  }))

  // Inclui mobilizadores do banco que ainda não estão no perfil
  for (const m of mobilizadores) {
    if (m.cidade.toLowerCase() !== cidade.toLowerCase()) continue
    if (liderancas.some((l) => l.nome === m.nome)) continue
    liderancas.push({
      nome: m.nome,
      ativo: m.ativo,
      papel: 'mobilizador',
      totalCadastros: m.totalCadastros,
      codigo: m.codigo,
      foto: personPhoto(m.nome, m.foto),
    })
  }

  liderancas.sort((a, b) => {
    if (a.ativo !== b.ativo) return a.ativo ? -1 : 1
    return b.totalCadastros - a.totalCadastros
  })

  const coordenadorFoto = personPhoto(
    perfil.coordenadorGeral,
    perfil.coordenadorFoto ||
      liderancas.find((l) => l.nome === perfil.coordenadorGeral)?.foto,
  )

  return {
    cidade: perfil.cidade,
    lat: coords.lat,
    lng: coords.lng,
    regiao: perfil.regiao,
    coordenadorGeral: perfil.coordenadorGeral,
    coordenadorFoto,
    capa: cityCover(perfil.cidade, perfil.capa),
    observacoes: perfil.observacoes,
    totalCadastros,
    totalAtivos: liderancas.filter((l) => l.ativo).length,
    totalInativos: liderancas.filter((l) => !l.ativo).length,
    liderancas,
  }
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
