import { useState } from 'react'
import type { Field, Sem } from '../types'
import type { OutRow } from '../presenters'
import { semLabel } from '../format'
import { analyzePainPoint } from '../ai'
import type { Metric } from '../ai'

interface CaptureFieldProps {
  field: Field
  value: number | null
  onChange: (v: number | null) => void
}

export function CaptureField({ field, value, onChange }: CaptureFieldProps) {
  const pre = field.t === 'money'
  const suf =
    field.t === 'pct' ? '%'
    : field.t === 'days' ? 'días'
    : field.t === 'num' && field.k === 'factorReemplazo' ? 'meses'
    : ''
  const ph =
    field.t === 'money' ? '0'
    : field.t === 'pct' ? '0.0'
    : field.t === 'num' ? '1.5'
    : '0'

  // Dinero, empleados y días: enteros con separador de miles, sin centavos.
  const intLike = field.t === 'money' || field.t === 'int' || field.t === 'days'

  const display =
    value == null ? '' : intLike ? Math.round(value).toLocaleString('en-US') : String(value)

  const handle = (raw: string) => {
    if (intLike) {
      const digits = raw.replace(/[^\d]/g, '')
      onChange(digits === '' ? null : parseInt(digits, 10))
    } else {
      if (raw.trim() === '') return onChange(null)
      const n = parseFloat(raw.replace(/[^\d.-]/g, ''))
      onChange(isNaN(n) ? null : n)
    }
  }

  return (
    <div className="field">
      <label>
        {field.label}
        {field.hint && <span className="hint">{field.hint}</span>}
      </label>
      <div className="inp">
        {pre && <span className="pre">$</span>}
        <input
          type="text"
          inputMode={intLike ? 'numeric' : 'decimal'}
          placeholder={ph}
          value={display}
          onChange={(e) => handle(e.target.value)}
        />
        {suf && <span className="suf">{suf}</span>}
      </div>
    </div>
  )
}

export function OutputRow({ label, sub, value, cls }: OutRow) {
  return (
    <div className="out">
      <div className="ol">
        {label}
        {sub && <small>{sub}</small>}
      </div>
      <div className={`ov ${cls ?? ''}`}>{value}</div>
    </div>
  )
}

interface ResultStripProps {
  sem: Sem
  title: string
  desc: string
}

export function ResultStrip({ sem, title, desc }: ResultStripProps) {
  return (
    <div className="result">
      <div className={`sem ${sem}`}>
        <span className="sd" />
        {semLabel(sem)}
      </div>
      <div className="rt">
        <div className="rl">Resultado</div>
        <div className="rv">{title}</div>
        <div className="rd">{desc}</div>
      </div>
    </div>
  )
}

type AnState = { status: 'idle' | 'loading' | 'done' | 'error'; text?: string }

export function Pains({
  items,
  context,
  metrics = [],
}: {
  items: string[]
  context?: string
  metrics?: Metric[]
}) {
  const [an, setAn] = useState<Record<number, AnState>>({})
  const [levels, setLevels] = useState<Record<number, number>>({})
  if (!items.length) return null

  const run = async (i: number, question: string) => {
    const level = levels[i] ?? 5
    setAn((s) => ({ ...s, [i]: { status: 'loading' } }))
    try {
      const text = await analyzePainPoint({
        question,
        context,
        level,
        levelLabel: `${level}/10`,
        metrics,
      })
      setAn((s) => ({ ...s, [i]: { status: 'done', text } }))
    } catch {
      setAn((s) => ({ ...s, [i]: { status: 'error' } }))
    }
  }

  return (
    <div className="pains">
      <div className="pl">Pain points · autoevaluación + análisis</div>
      <ul>
        {items.map((p, i) => {
          const st = an[i]?.status ?? 'idle'
          const level = levels[i] ?? 5
          return (
            <li key={i} className={st === 'done' ? 'has-an' : ''}>
              <div className="pain-row">
                <span className="pain-mark">?</span>
                <span className="pain-q">{p}</span>
                <button
                  className="pain-btn"
                  onClick={() => run(i, p)}
                  disabled={st === 'loading'}
                >
                  {st === 'loading' ? 'Analizando…' : st === 'done' ? 'Regenerar' : 'Análisis'}
                </button>
              </div>
              <div className="pain-slider">
                <div className="ps-top">
                  <span className="ps-l">Nivel de control hoy</span>
                  <span className="ps-v"><b>{level}</b> / 10</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10}
                  step={1}
                  value={level}
                  onChange={(e) =>
                    setLevels((s) => ({ ...s, [i]: parseInt(e.target.value, 10) }))
                  }
                />
                <div className="ps-ends">
                  <span>0 · cero control</span>
                  <span>10 · control total</span>
                </div>
              </div>
              {st === 'done' && (
                <div className="pain-an">
                  <div className="pain-an-h">Análisis · IA</div>
                  <div className="pain-an-b">{an[i]!.text}</div>
                </div>
              )}
              {st === 'error' && (
                <div className="pain-an">
                  <div className="pain-an-b err">No se pudo generar el análisis. Intenta de nuevo.</div>
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
