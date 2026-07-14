import type { Results } from './compute'
import type { Sem } from './types'
import { money, pct } from './format'

export interface OutRow {
  label: string
  sub?: string
  value: string
  cls?: '' | 'muted' | 'pos' | 'neg'
}
export interface ResultInfo {
  sem: Sem
  title: string
  desc: string
}
export interface BlockView {
  rows: OutRow[]
  result: ResultInfo
}

export function blockView(key: string, R: Results): BlockView | null {
  if (key === 'b1') {
    const c = R.b1
    return {
      rows: [
        { label: 'Nómina como % de ventas', sub: 'umbral ajustable', value: pct(c.pctVentas), cls: c.pctVentas == null ? 'muted' : '' },
        { label: 'Venta mensual por empleado', value: money(c.ventaEmp), cls: c.ventaEmp == null ? 'muted' : '' },
        { label: 'Costo promedio por empleado', value: money(c.costoEmp), cls: c.costoEmp == null ? 'muted' : '' },
        { label: 'Ventas − nómina (crecimiento)', sub: 'brecha de productividad', value: c.brecha == null ? '—' : (c.brecha >= 0 ? '+' : '') + c.brecha.toFixed(1) + ' pts', cls: c.brecha == null ? 'muted' : c.brecha >= 0 ? 'pos' : 'neg' },
        { label: 'Tendencia de productividad', value: c.tendencia ?? '—', cls: c.tendencia == null ? 'muted' : c.brecha != null && c.brecha >= 0 ? 'pos' : 'neg' },
      ],
      result: {
        sem: c.sem,
        title: 'Presión y productividad de la nómina',
        desc: c.sem === 'n' ? 'Captura ventas, nómina y plantilla para diagnosticar.'
          : c.sem === 'v' ? 'Nómina en rango sano frente a ventas.'
          : c.sem === 'a' ? 'La nómina empieza a pesar. Vigilar la brecha de crecimiento.'
          : 'Nómina alta frente a ventas: presión sobre la rentabilidad.',
      },
    }
  }
  if (key === 'b2') {
    const c = R.b2
    return {
      rows: [
        { label: 'Nómina real promedio', sub: '3 meses', value: money(c.realProm), cls: c.realProm == null ? 'muted' : '' },
        { label: 'Rango de variación mensual', sub: 'máx − mín', value: money(c.rango), cls: c.rango == null ? 'muted' : '' },
        { label: 'Desviación vs. nómina base', value: c.desvVsBase == null ? '—' : money(c.desvVsBase), cls: c.desvVsBase == null ? 'muted' : c.desvVsBase > 0 ? 'neg' : 'pos' },
        { label: 'Extras explicados', sub: 'bonos + extra + eventual + ajustes', value: money(c.explicado) },
        { label: 'Incremento no explicado', sub: 'mensual', value: c.noExplicado == null ? '—' : money(c.noExplicado), cls: c.noExplicado == null ? 'muted' : c.noExplicado > 0 ? 'neg' : '' },
        { label: 'Proyección anual de fuga', sub: 'desviación no explicada × 12', value: c.noExplicado == null ? '—' : money(c.proyAnual), cls: c.proyAnual > 0 ? 'neg' : 'muted' },
      ],
      result: {
        sem: c.sem,
        title: 'Variaciones y fugas de nómina',
        desc: c.sem === 'n' ? 'Captura nómina base y los 3 meses reales.'
          : c.sem === 'v' ? 'Variaciones controladas y explicables.'
          : c.sem === 'a' ? 'Hay desviación no explicada. Revisar política de pagos.'
          : 'Fuga relevante no explicada. Requiere conciliación inmediata.',
      },
    }
  }
  if (key === 'b3') {
    const c = R.b3
    return {
      rows: [
        { label: 'Índice de rotación anual', sub: 'umbral ajustable', value: pct(c.indice), cls: c.indice == null ? 'muted' : '' },
        { label: 'Costo de reemplazo', sub: 'por baja', value: money(c.reemplazo), cls: c.reemplazo == null ? 'muted' : '' },
        { label: 'Costo de vacante', sub: 'productividad perdida', value: money(c.vacante), cls: c.vacante == null ? 'muted' : '' },
        { label: 'Costo de rampa', sub: 'curva de capacitación', value: money(c.rampa), cls: c.rampa == null ? 'muted' : '' },
        { label: 'Costo total por baja', value: money(c.porBaja), cls: c.porBaja == null ? 'muted' : '' },
        { label: 'Costo anual de rotación', sub: 'por baja × bajas', value: c.anual > 0 ? money(c.anual) : '—', cls: c.anual > 0 ? 'neg' : 'muted' },
      ],
      result: {
        sem: c.sem,
        title: 'Costo económico de la rotación',
        desc: c.sem === 'n' ? 'Captura bajas y sueldo promedio para estimar.'
          : c.sem === 'v' ? 'Rotación bajo control.'
          : c.sem === 'a' ? 'Rotación moderada con costo acumulado relevante.'
          : 'Rotación alta: fuga económica significativa cada año.',
      },
    }
  }
  return null
}

export interface ScoreDim {
  name: string
  sem: Sem
  value: string
  pending: boolean
}

export function scorecard(R: Results): ScoreDim[] {
  const dims: ScoreDim[] = []
  const push = (name: string, sem: Sem, value: string, pending: boolean) =>
    dims.push({ name, sem, value, pending })

  const b1 = R.b1
  push('Presión de nómina', b1.sem, { v: 'Sano', a: 'Vigilar', r: 'Crítico', n: 'Pendiente' }[b1.sem], b1.sem === 'n')

  if (b1.brecha != null) push('Productividad', b1.brecha >= 0 ? 'v' : 'r', b1.brecha >= 0 ? 'Positiva' : 'Bajo presión', false)
  else push('Productividad', 'n', 'Pendiente', true)

  const b2 = R.b2
  push('Variaciones de nómina', b2.sem, { v: 'Controlado', a: 'Vigilar', r: 'Fuga', n: 'Pendiente' }[b2.sem], b2.sem === 'n')

  const b3 = R.b3
  push('Rotación', b3.sem, { v: 'Bajo', a: 'Moderado', r: 'Alto', n: 'Pendiente' }[b3.sem], b3.sem === 'n')

  push('Cobertura de vacantes', 'n', 'Pendiente', true)
  push('Rentabilidad por área', 'n', 'Pendiente', true)
  push('Desarrollo Organizacional', 'n', 'Pendiente', true)
  push('Calidad de información', 'n', 'Pendiente', true)
  push('Fortaleza de mandos', 'n', 'Pendiente', true)
  push('Dependencia del CEO', 'n', 'Pendiente', true)

  return dims
}
