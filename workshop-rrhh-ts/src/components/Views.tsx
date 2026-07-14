import type { Block, State, BlockKey, Field } from '../types'
import type { Results } from '../compute'
import { blockView, scorecard } from '../presenters'
import { money0, money, pct, num, has } from '../format'
import { CaptureField, OutputRow, ResultStrip, Pains } from './Fields'
import type { Metric } from '../ai'

const fmtField = (t: Field['t'], v: number): string =>
  t === 'money' ? money(v) : t === 'pct' ? pct(v) : t === 'days' ? `${num(v)} días` : num(v)

/* ---------- Bloque 0 · Información previa ---------- */
export const CHECKLIST = [
  'Nómina mensual de los últimos 3 meses',
  'Ventas mensuales de los últimos 3 meses',
  'Altas y bajas de personal del último año',
  'Número actual de vacantes y tiempo de cobertura',
  'Gasto anual en capacitación y Desarrollo Organizacional',
  'Organigrama actual',
]

export function IntakeView({
  checks,
  onToggle,
}: {
  checks: boolean[]
  onToggle: (i: number) => void
}) {
  const done = checks.filter(Boolean).length
  return (
    <>
      <div className="bhead">
        <div className="num">BLOQUE 0 · CAPTURA INICIAL</div>
        <h2>Información previa</h2>
        <p>
          El participante solo necesita traer cifras aproximadas. No se requiere información
          perfecta: el objetivo es dimensionar el problema, no auditarlo.
        </p>
      </div>
      <div className="card intake-card">
        <div className="ch">
          <div className="ci calc">✓</div>
          <div>
            <h3>Checklist</h3>
            <div className="sub">Información necesaria para este workshop</div>
          </div>
          <span className="ch-count">{done}/{CHECKLIST.length}</span>
        </div>
        <div className="cb">
          <ul className="checklist">
            {CHECKLIST.map((item, i) => (
              <li
                key={i}
                className={checks[i] ? 'on' : ''}
                onClick={() => onToggle(i)}
                role="checkbox"
                aria-checked={checks[i]}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault()
                    onToggle(i)
                  }
                }}
              >
                <span className="cbx" aria-hidden>{checks[i] ? '✓' : ''}</span>
                <span className="ctx">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

/* ---------- Bloques con cálculo en vivo ---------- */
export function BlockView({
  block,
  state,
  results,
  onChange,
}: {
  block: Block
  state: State
  results: Results
  onChange: (bk: BlockKey, k: string, v: number | null) => void
}) {
  const view = blockView(block.key, results)
  const bk = block.key as BlockKey
  const values = state[bk] as Record<string, number | null>

  const metrics: Metric[] = [
    ...(block.fields ?? [])
      .filter((f) => has(values[f.k]))
      .map((f) => ({ label: f.label, value: fmtField(f.t, values[f.k] as number) })),
    ...(view?.rows ?? [])
      .filter((r) => r.value && r.value !== '—')
      .map((r) => ({ label: r.label, value: r.value })),
  ]

  return (
    <>
      <div className="bhead">
        <div className="num">BLOQUE {block.num}</div>
        <h2>{block.title}</h2>
        <p>{block.resultado}.</p>
      </div>
      <div className="grid2">
        <div className="card">
          <div className="ch">
            <div className="ci cap">{block.num}</div>
            <div>
              <h3>Datos capturados</h3>
              <div className="sub">El CEO llena</div>
            </div>
          </div>
          <div className="cb">
            {block.fields!.map((f) => (
              <CaptureField
                key={f.k}
                field={f}
                value={values[f.k] ?? null}
                onChange={(v) => onChange(bk, f.k, v)}
              />
            ))}
          </div>
        </div>
        <div className="card">
          <div className="ch">
            <div className="ci calc">Σ</div>
            <div>
              <h3>Cálculo en vivo</h3>
              <div className="sub">El sistema procesa</div>
            </div>
          </div>
          <div className="cb">
            {view?.rows.map((r, i) => (
              <OutputRow key={i} {...r} />
            ))}
          </div>
        </div>
      </div>
      {view && <ResultStrip {...view.result} />}
      <Pains items={block.pains ?? []} context={block.title} metrics={metrics} />
    </>
  )
}

/* ---------- Bloques mapeados (aún sin cálculo) ---------- */
export function RefView({ block }: { block: Block }) {
  const col = (title: string, items: string[]) =>
    items.length ? (
      <div className="reflist">
        <div className="rh">{title}</div>
        <ul>
          {items.map((i, idx) => (
            <li key={idx}>{i}</li>
          ))}
        </ul>
      </div>
    ) : null

  return (
    <>
      <div className="bhead">
        <div className="num">BLOQUE {block.num}</div>
        <h2>{block.title}</h2>
        <p>{block.resultado}.</p>
      </div>
      <div className="refgrid">
        {col('Datos capturados', block.datos ?? [])}
        {col('El sistema calcula', block.calcula ?? [])}
      </div>
      <Pains items={block.pains ?? []} context={block.title} />
      <div className="soon">
        <span className="tag">Próxima iteración</span>
        <span>
          <b>Captura y cálculo en vivo</b> — el contenido ya está mapeado; activamos los campos y
          fórmulas en el siguiente corte para que quede como los Bloques 1–3.
        </span>
      </div>
    </>
  )
}

/* ---------- Diagnóstico ejecutivo ---------- */
export function DiagView({ results }: { results: Results }) {
  const dims = scorecard(results)
  const total = results.total
  return (
    <>
      <div className="bhead">
        <div className="num">DIAGNÓSTICO EJECUTIVO</div>
        <h2>Rentabilidad del Recurso Humano</h2>
        <p>Síntesis en vivo de lo capturado. Se completa conforme avanzan los bloques.</p>
      </div>

      <div className="hero">
        <div className="he">Bloque 8 · Costo de no actuar</div>
        <div className="hl">
          Con los datos capturados hasta ahora, tu empresa podría estar perdiendo anualmente:
        </div>
        <div className={`hn ${total > 0 ? '' : 'zero'}`}>{money0(total)}</div>
        <div className="hnote">
          Estimación ejecutiva del tamaño del problema, no una auditoría definitiva. La cifra crece
          conforme se activan los bloques de rotación, vacantes, ROI y estructura.
        </div>
      </div>

      <div className="scorecard">
        <div className="sc-t">Scorecard · 10 dimensiones</div>
        <div className="sc-grid">
          {dims.map((d, i) => (
            <div key={i} className={`sc ${d.pending ? 'pend' : ''}`}>
              <span className={`scd ${d.pending ? '' : d.sem}`} />
              <span className="scn">{d.name}</span>
              <span className="scv">{d.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="sc-t">Plan de trabajo de 90 días</div>
      <div className="plan">
        <div className="pcol">
          <div className="ph">
            <span className="pd">30</span>
            <span className="pt">Obtener control</span>
          </div>
          <ul>
            <li>Conciliación y análisis de nómina</li>
            <li>Indicadores de rotación y cobertura</li>
            <li>Identificación de puestos críticos</li>
            <li>Scorecard básico de RRHH</li>
          </ul>
        </div>
        <div className="pcol">
          <div className="ph">
            <span className="pd">60</span>
            <span className="pt">Corregir fugas</span>
          </div>
          <ul>
            <li>Plan para reducir rotación</li>
            <li>Rediseño de cobertura de vacantes</li>
            <li>Revisión de estructura y cargas</li>
            <li>Indicadores para mandos medios</li>
          </ul>
        </div>
        <div className="pcol">
          <div className="ph">
            <span className="pd">90</span>
            <span className="pt">Elevar rentabilidad</span>
          </div>
          <ul>
            <li>Tabuladores con inteligencia financiera</li>
            <li>Modelo de productividad por área</li>
            <li>ROI de capacitación y DO</li>
            <li>Sistema de Inteligencia de RRHH</li>
          </ul>
        </div>
      </div>

      <div className="note">
        AXON entrega el diagnóstico inicial · el turnaround convierte el diagnóstico en control,
        ahorro y rentabilidad real.
      </div>
    </>
  )
}
