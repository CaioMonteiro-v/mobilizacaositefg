import type { LiderancaMunicipal, MunicipioDetalhe } from '../types'

interface MunicipioPanelProps {
  detalhe: MunicipioDetalhe
  onClose: () => void
}

const papelLabel: Record<LiderancaMunicipal['papel'], string> = {
  coordenador: 'Coordenador(a)',
  lideranca: 'Liderança',
  mobilizador: 'Mobilizador(a)',
}

function PersonCard({
  pessoa,
  ativo,
}: {
  pessoa: LiderancaMunicipal
  ativo: boolean
}) {
  return (
    <li className={`person-card${ativo ? '' : ' person-card--inactive'}`}>
      <img
        className="person-card__photo"
        src={pessoa.foto}
        alt={`Foto de ${pessoa.nome}`}
        loading="lazy"
        width={56}
        height={56}
      />
      <div className="person-card__body">
        <span className="person-card__name">{pessoa.nome}</span>
        <span className="person-card__papel">{papelLabel[pessoa.papel]}</span>
      </div>
      <div className="person-card__meta">
        <span className={`badge ${ativo ? 'badge--ativo' : 'badge--inativo'}`}>
          {ativo ? 'Ativo' : 'Inativo'}
        </span>
        <span>{pessoa.totalCadastros} cadastros</span>
      </div>
    </li>
  )
}

export function MunicipioPanel({ detalhe, onClose }: MunicipioPanelProps) {
  const ativos = detalhe.liderancas.filter((l) => l.ativo)
  const inativos = detalhe.liderancas.filter((l) => !l.ativo)

  return (
    <aside
      className="municipio-panel panel"
      aria-live="polite"
      id="municipio-detalhe"
    >
      <div className="municipio-panel__cover">
        <img src={detalhe.capa} alt="" aria-hidden="true" />
        <div className="municipio-panel__cover-fade" />
        <button
          type="button"
          className="btn btn--ghost btn--sm municipio-panel__close"
          onClick={onClose}
        >
          Fechar
        </button>
        <div className="municipio-panel__cover-text">
          <p className="municipio-panel__eyebrow">{detalhe.regiao}</p>
          <h3>{detalhe.cidade}</h3>
        </div>
      </div>

      <div className="municipio-panel__body">
        <div className="coordenador-card">
          <img
            className="coordenador-card__photo"
            src={detalhe.coordenadorFoto}
            alt={`Foto de ${detalhe.coordenadorGeral}`}
            width={88}
            height={88}
          />
          <div>
            <span className="label">Coordenador geral</span>
            <strong>{detalhe.coordenadorGeral}</strong>
            <p>{detalhe.observacoes}</p>
          </div>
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

        <div className="lideranca-block">
          <h4>Lideranças ativas</h4>
          {ativos.length === 0 ? (
            <p className="hint">Nenhuma liderança ativa neste município.</p>
          ) : (
            <ul className="lideranca-list">
              {ativos.map((l) => (
                <PersonCard key={l.nome} pessoa={l} ativo />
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
                <PersonCard key={l.nome} pessoa={l} ativo={false} />
              ))}
            </ul>
          )}
        </div>
      </div>
    </aside>
  )
}
