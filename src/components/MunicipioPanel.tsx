import type { MunicipioDetalhe } from '../types'

interface MunicipioPanelProps {
  detalhe: MunicipioDetalhe
  onClose: () => void
}

const papelLabel: Record<MunicipioDetalhe['liderancas'][number]['papel'], string> = {
  coordenador: 'Coordenador(a)',
  lideranca: 'Liderança',
  mobilizador: 'Mobilizador(a)',
}

export function MunicipioPanel({ detalhe, onClose }: MunicipioPanelProps) {
  const ativos = detalhe.liderancas.filter((l) => l.ativo)
  const inativos = detalhe.liderancas.filter((l) => !l.ativo)

  return (
    <aside className="municipio-panel panel" aria-live="polite">
      <div className="municipio-panel__head">
        <div>
          <p className="municipio-panel__eyebrow">{detalhe.regiao}</p>
          <h3>{detalhe.cidade}</h3>
        </div>
        <button type="button" className="btn btn--ghost btn--sm" onClick={onClose}>
          Fechar
        </button>
      </div>

      <div className="municipio-panel__coords">
        <div>
          <span className="label">Coordenador geral</span>
          <strong>{detalhe.coordenadorGeral}</strong>
        </div>
        <div className="municipio-panel__stats">
          <div>
            <strong>{detalhe.totalCadastros}</strong>
            <span>cadastros</span>
          </div>
          <div>
            <strong>{detalhe.totalAtivos}</strong>
            <span>ativos</span>
          </div>
          <div>
            <strong>{detalhe.totalInativos}</strong>
            <span>inativos</span>
          </div>
        </div>
      </div>

      <p className="municipio-panel__note">{detalhe.observacoes}</p>

      <div className="lideranca-block">
        <h4>Lideranças ativas</h4>
        {ativos.length === 0 ? (
          <p className="hint">Nenhuma liderança ativa neste município.</p>
        ) : (
          <ul className="lideranca-list">
            {ativos.map((l) => (
              <li key={l.nome}>
                <div>
                  <span className="lideranca-list__name">{l.nome}</span>
                  <span className="lideranca-list__papel">{papelLabel[l.papel]}</span>
                </div>
                <div className="lideranca-list__meta">
                  <span className="badge badge--ativo">Ativo</span>
                  <span>{l.totalCadastros} cadastros</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="lideranca-block">
        <h4>Lideranças inativas</h4>
        {inativos.length === 0 ? (
          <p className="hint">Todas as lideranças estão ativas.</p>
        ) : (
          <ul className="lideranca-list">
            {inativos.map((l) => (
              <li key={l.nome}>
                <div>
                  <span className="lideranca-list__name">{l.nome}</span>
                  <span className="lideranca-list__papel">{papelLabel[l.papel]}</span>
                </div>
                <div className="lideranca-list__meta">
                  <span className="badge badge--inativo">Inativo</span>
                  <span>{l.totalCadastros} cadastros</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  )
}
