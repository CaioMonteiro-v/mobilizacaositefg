import type { Mobilizador } from '../types'

interface RankingProps {
  items: Mobilizador[]
}

export function Ranking({ items }: RankingProps) {
  return (
    <ol className="ranking-list">
      {items.map((item, index) => (
        <li
          key={item.id}
          className="ranking-item"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <span className="ranking-item__pos" aria-hidden="true">
            {index + 1}
          </span>
          <div>
            <div className="ranking-item__name">{item.nome}</div>
            <div className="ranking-item__meta">
              {item.cidade} · código <code>{item.codigo}</code>
            </div>
          </div>
          <div className="ranking-item__count">
            {item.totalCadastros}
            <small>números</small>
          </div>
        </li>
      ))}
    </ol>
  )
}
