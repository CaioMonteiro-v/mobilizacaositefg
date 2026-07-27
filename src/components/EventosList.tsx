import { format, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import type { Evento } from '../types'

interface EventosListProps {
  eventos: Evento[]
}

export function EventosList({ eventos }: EventosListProps) {
  return (
    <div className="events-grid">
      {eventos.map((evento) => {
        const date = parseISO(evento.data)
        return (
          <article key={evento.id} className="panel event-item">
            <div className="event-date">
              <span className="event-date__day">{format(date, 'dd')}</span>
              <span className="event-date__month">
                {format(date, 'MMM', { locale: ptBR })}
              </span>
            </div>
            <div>
              <h3>{evento.nome}</h3>
              <div className="event-meta">
                <span>
                  {format(date, "EEEE, d 'de' MMMM", { locale: ptBR })} · {evento.hora}
                </span>
                <span>{evento.local}</span>
              </div>
              <p>{evento.descricao}</p>
            </div>
          </article>
        )
      })}
    </div>
  )
}
