import type { CSSProperties } from 'react'
import type { Results } from '../compute'
import type { Sem } from '../types'
import { BLOCKS } from '../blocks'

interface SidebarProps {
  view: string
  onNavigate: (key: string) => void
  results: Results
}

export function Sidebar({ view, onNavigate, results }: SidebarProps) {
  const ready = [results.b1.ready, results.b2.ready, results.b3.ready]
  const done = ready.filter(Boolean).length
  const total = 3
  const p = ((done / total) * 100).toFixed(0)
  const dots: Record<string, Sem> = { b1: results.b1.sem, b2: results.b2.sem, b3: results.b3.sem }

  let last: string | null = null

  return (
    <aside className="side">
      <div className="head">
        <img className="brand" src="/andersen-logo.png" alt="Andersen" />
        <div className="k">Business Workshops</div>
        <h2>
          Rentabilidad del
          <br />
          Recurso Humano
        </h2>
      </div>

      <div className="progress">
        <div className="ring" style={{ '--p': p } as CSSProperties}>
          <span>{done}/{total}</span>
        </div>
        <div className="pl">
          <b>{done === 0 ? 'Sin capturar' : done === total ? 'Bloques activos listos' : `${done} de ${total} listos`}</b>
          Bloques con datos completos
        </div>
      </div>

      <div className="nav">
        {BLOCKS.map((b) => {
          const showLabel = b.group && b.group !== last
          if (showLabel) {
            last = b.group!
          }
          const dot = dots[b.key]
          return (
            <div key={b.key}>
              {showLabel && <div className="navlbl">{b.group}</div>}
              <a
                className={view === b.key ? 'on' : ''}
                onClick={() => onNavigate(b.key)}
              >
                <span className="n">{b.num}</span>
                <span className="t">{b.nav}</span>
                {!b.intake && <span className={`dot ${dot && dot !== 'n' ? dot : ''}`} />}
              </a>
            </div>
          )
        })}
        <a className={`diag ${view === 'diag' ? 'on' : ''}`} onClick={() => onNavigate('diag')}>
          <span className="n">◆</span>
          <span className="t">Diagnóstico ejecutivo</span>
        </a>
      </div>
    </aside>
  )
}
