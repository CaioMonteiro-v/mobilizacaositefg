import cors from 'cors'
import express from 'express'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { v4 as uuidv4 } from 'uuid'
import type { Cadastro, Evento, HeatPoint, Mobilizador } from '../src/types.js'
import {
  buildCadastrosSeed,
  buildMunicipioDetalhe,
  cidadesMT,
  eventosSeed,
  mobilizadoresSeed,
  municipiosSeed,
  siteConfig,
} from './seed.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.join(__dirname, 'data')
const dbPath = path.join(dataDir, 'db.json')

interface DbShape {
  mobilizadores: Mobilizador[]
  cadastros: Cadastro[]
  eventos: Evento[]
}

function ensureDb(): DbShape {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }

  if (!fs.existsSync(dbPath)) {
    const mobilizadores = structuredClone(mobilizadoresSeed)
    const cadastros = buildCadastrosSeed(mobilizadores)
    const db: DbShape = {
      mobilizadores,
      cadastros,
      eventos: structuredClone(eventosSeed),
    }
    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2))
    return db
  }

  return JSON.parse(fs.readFileSync(dbPath, 'utf-8')) as DbShape
}

function saveDb(db: DbShape) {
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2))
}

function recomputeTotals(db: DbShape) {
  for (const m of db.mobilizadores) {
    m.totalCadastros = db.cadastros.filter((c) => c.mobilizadorId === m.id).length
  }
}

function heatPoints(cadastros: Cadastro[]): HeatPoint[] {
  const map = new Map<string, HeatPoint>()
  for (const c of cadastros) {
    const key = c.cidade
    const existing = map.get(key)
    if (existing) {
      existing.total += 1
      existing.intensity = existing.total
      existing.lat = (existing.lat * (existing.total - 1) + c.lat) / existing.total
      existing.lng = (existing.lng * (existing.total - 1) + c.lng) / existing.total
    } else {
      map.set(key, {
        cidade: c.cidade,
        lat: c.lat,
        lng: c.lng,
        total: 1,
        intensity: 1,
      })
    }
  }
  return Array.from(map.values()).sort((a, b) => b.total - a.total)
}

const app = express()
const PORT = Number(process.env.PORT) || 3001

app.use(cors())
app.use(express.json())

app.get('/api/config', (_req, res) => {
  res.json(siteConfig)
})

app.get('/api/stats', (_req, res) => {
  const db = ensureDb()
  const cidades = new Set(db.cadastros.map((c) => c.cidade))
  res.json({
    totalCadastros: db.cadastros.length,
    totalMobilizadores: db.mobilizadores.length,
    totalCidades: cidades.size,
    totalEventos: db.eventos.length,
  })
})

app.get('/api/heatmap', (_req, res) => {
  const db = ensureDb()
  const fromCadastros = heatPoints(db.cadastros)
  const byCity = new Map(fromCadastros.map((p) => [p.cidade, p]))

  // Garante todos os municípios do perfil no mapa (mesmo com 0 cadastros)
  for (const perfil of municipiosSeed) {
    if (byCity.has(perfil.cidade)) continue
    const coords = cidadesMT[perfil.cidade]
    if (!coords) continue
    byCity.set(perfil.cidade, {
      cidade: perfil.cidade,
      lat: coords.lat,
      lng: coords.lng,
      total: 0,
      intensity: 0.15,
    })
  }

  const points = Array.from(byCity.values()).sort((a, b) => b.total - a.total)

  res.json({
    points,
    raw: db.cadastros.map((c) => ({
      lat: c.lat,
      lng: c.lng,
      intensity: 0.6,
      cidade: c.cidade,
    })),
    bounds: {
      center: [-12.8, -55.8] as [number, number],
      zoom: 6,
    },
  })
})

app.get('/api/municipios', (_req, res) => {
  const db = ensureDb()
  recomputeTotals(db)
  const list = municipiosSeed
    .map((m) => buildMunicipioDetalhe(m.cidade, db.cadastros, db.mobilizadores))
    .filter(Boolean)
    .sort((a, b) => (b?.totalCadastros || 0) - (a?.totalCadastros || 0))
  res.json(list)
})

app.get('/api/municipios/:cidade', (req, res) => {
  const db = ensureDb()
  recomputeTotals(db)
  const cidade = decodeURIComponent(req.params.cidade)
  const detalhe = buildMunicipioDetalhe(cidade, db.cadastros, db.mobilizadores)
  if (!detalhe) {
    res.status(404).json({ error: 'Município não encontrado' })
    return
  }
  res.json(detalhe)
})

app.get('/api/ranking', (_req, res) => {
  const db = ensureDb()
  recomputeTotals(db)
  const ranking = [...db.mobilizadores].sort(
    (a, b) => b.totalCadastros - a.totalCadastros,
  )
  res.json(ranking)
})

app.get('/api/mobilizadores', (_req, res) => {
  const db = ensureDb()
  recomputeTotals(db)
  res.json(db.mobilizadores)
})

app.get('/api/mobilizadores/:codigo', (req, res) => {
  const db = ensureDb()
  const mob = db.mobilizadores.find((m) => m.codigo === req.params.codigo)
  if (!mob) {
    res.status(404).json({ error: 'Mobilizador não encontrado' })
    return
  }
  recomputeTotals(db)
  res.json(mob)
})

app.post('/api/mobilizadores', (req, res) => {
  const db = ensureDb()
  const { nome, cidade, codigo } = req.body as {
    nome?: string
    cidade?: string
    codigo?: string
  }

  if (!nome?.trim()) {
    res.status(400).json({ error: 'Nome é obrigatório' })
    return
  }

  const slug =
    codigo?.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-') ||
    nome
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')

  if (db.mobilizadores.some((m) => m.codigo === slug)) {
    res.status(409).json({ error: 'Código já em uso. Escolha outro.' })
    return
  }

  const cidadeFinal = cidade && cidadesMT[cidade] ? cidade : 'Cuiabá'
  const novo: Mobilizador = {
    id: uuidv4(),
    nome: nome.trim(),
    codigo: slug,
    cidade: cidadeFinal,
    totalCadastros: 0,
    ativo: true,
  }

  db.mobilizadores.push(novo)
  saveDb(db)
  res.status(201).json(novo)
})

app.get('/api/cadastros', (req, res) => {
  const db = ensureDb()
  const { mobilizadorId, q } = req.query
  let list = [...db.cadastros]

  if (typeof mobilizadorId === 'string' && mobilizadorId) {
    list = list.filter((c) => c.mobilizadorId === mobilizadorId)
  }

  if (typeof q === 'string' && q.trim()) {
    const term = q.trim().toLowerCase()
    list = list.filter(
      (c) =>
        c.nomeCompleto.toLowerCase().includes(term) ||
        c.telefone.includes(term) ||
        c.cidade.toLowerCase().includes(term) ||
        c.mobilizadorNome.toLowerCase().includes(term),
    )
  }

  list.sort(
    (a, b) => new Date(b.dataHora).getTime() - new Date(a.dataHora).getTime(),
  )
  res.json(list)
})

app.post('/api/cadastros', (req, res) => {
  const db = ensureDb()
  const { nomeCompleto, telefone, codigoMobilizador, cidade } = req.body as {
    nomeCompleto?: string
    telefone?: string
    codigoMobilizador?: string
    cidade?: string
  }

  if (!nomeCompleto?.trim() || !telefone?.trim()) {
    res.status(400).json({ error: 'Nome e telefone são obrigatórios' })
    return
  }

  const mob =
    db.mobilizadores.find((m) => m.codigo === codigoMobilizador) ||
    db.mobilizadores[0]

  if (!mob) {
    res.status(400).json({ error: 'Nenhum mobilizador disponível' })
    return
  }

  const cidadeFinal =
    (cidade && cidadesMT[cidade] ? cidade : null) || mob.cidade || 'Cuiabá'
  const coords = cidadesMT[cidadeFinal] ?? cidadesMT.Cuiabá

  const novo: Cadastro = {
    id: uuidv4(),
    nomeCompleto: nomeCompleto.trim(),
    telefone: telefone.trim(),
    dataHora: new Date().toISOString(),
    mobilizadorId: mob.id,
    mobilizadorNome: mob.nome,
    cidade: cidadeFinal,
    lat: coords.lat + (Math.random() - 0.5) * 0.06,
    lng: coords.lng + (Math.random() - 0.5) * 0.06,
  }

  db.cadastros.unshift(novo)
  recomputeTotals(db)
  saveDb(db)
  res.status(201).json(novo)
})

app.get('/api/eventos', (_req, res) => {
  const db = ensureDb()
  const sorted = [...db.eventos].sort(
    (a, b) => new Date(a.data).getTime() - new Date(b.data).getTime(),
  )
  res.json(sorted)
})

app.get('/api/cidades', (_req, res) => {
  res.json(Object.keys(cidadesMT).sort((a, b) => a.localeCompare(b, 'pt-BR')))
})

const isProd = process.env.NODE_ENV === 'production'
if (isProd) {
  const dist = path.join(__dirname, '..', 'dist')
  app.use(express.static(dist))
  app.get('/{*path}', (_req, res) => {
    res.sendFile(path.join(dist, 'index.html'))
  })
}

ensureDb()

app.listen(PORT, () => {
  console.log(`API Fabio Garcia ouvindo em http://localhost:${PORT}`)
})
