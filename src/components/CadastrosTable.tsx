import { format, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { useMemo, useState } from 'react'
import type { Cadastro, Mobilizador } from '../types'

interface CadastrosTableProps {
  cadastros: Cadastro[]
  mobilizadores: Mobilizador[]
}

export function CadastrosTable({ cadastros, mobilizadores }: CadastrosTableProps) {
  const [q, setQ] = useState('')
  const totals = useMemo(() => {
    const map = new Map(mobilizadores.map((m) => [m.id, m.totalCadastros]))
    return map
  }, [mobilizadores])

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) return cadastros
    return cadastros.filter(
      (c) =>
        c.nomeCompleto.toLowerCase().includes(term) ||
        c.telefone.includes(term) ||
        c.cidade.toLowerCase().includes(term) ||
        c.mobilizadorNome.toLowerCase().includes(term),
    )
  }, [cadastros, q])

  return (
    <div>
      <div className="toolbar">
        <input
          type="search"
          placeholder="Buscar por nome, telefone, cidade ou liderança…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Buscar cadastros"
        />
        <span style={{ color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
          {filtered.length} registro{filtered.length === 1 ? '' : 's'}
        </span>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Nome completo</th>
              <th>Telefone</th>
              <th>Data e hora</th>
              <th>Cidade</th>
              <th>Liderança</th>
              <th>Total da liderança</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id}>
                <td>{c.nomeCompleto}</td>
                <td>{c.telefone}</td>
                <td>
                  {format(parseISO(c.dataHora), "dd/MM/yyyy 'às' HH:mm", {
                    locale: ptBR,
                  })}
                </td>
                <td>{c.cidade}</td>
                <td>{c.mobilizadorNome}</td>
                <td>{totals.get(c.mobilizadorId) ?? '—'}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', color: 'var(--ink-muted)' }}>
                  Nenhum cadastro encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
