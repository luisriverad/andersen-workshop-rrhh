import type { State, Sem } from './types'
import { has } from './format'

export interface B1Result {
  pctVentas: number | null
  ventaEmp: number | null
  costoEmp: number | null
  brecha: number | null
  tendencia: string | null
  sem: Sem
  ready: boolean
}
export interface B2Result {
  realProm: number | null
  rango: number | null
  desvVsBase: number | null
  explicado: number
  noExplicado: number | null
  proyAnual: number
  sem: Sem
  ready: boolean
}
export interface B3Result {
  indice: number | null
  reemplazo: number | null
  vacante: number | null
  rampa: number | null
  porBaja: number | null
  anual: number
  sem: Sem
  ready: boolean
}
export interface Results {
  b1: B1Result
  b2: B2Result
  b3: B3Result
  total: number
}

export function compute(S: State): Results {
  // ---------- Bloque 1 · ¿Cuánto pesa tu nómina? ----------
  const b1 = S.b1
  const emp1 = b1.empleados ?? S.intake.empleados
  const c1: B1Result = {
    pctVentas: null, ventaEmp: null, costoEmp: null, brecha: null,
    tendencia: null, sem: 'n', ready: false,
  }
  c1.pctVentas = has(b1.nominaProm) && has(b1.ventasProm) && b1.ventasProm > 0
    ? (b1.nominaProm / b1.ventasProm) * 100 : null
  c1.ventaEmp = has(b1.ventasProm) && has(emp1) && emp1 > 0 ? b1.ventasProm / emp1 : null
  c1.costoEmp = has(b1.nominaProm) && has(emp1) && emp1 > 0 ? b1.nominaProm / emp1 : null
  c1.brecha = has(b1.crecVentas) && has(b1.crecNomina) ? b1.crecVentas - b1.crecNomina : null
  c1.ready = has(b1.ventasProm) && has(b1.nominaProm) && has(emp1)
  // semáforo presión de nómina — umbral ajustable
  if (c1.pctVentas == null) c1.sem = 'n'
  else if (c1.pctVentas <= 25) c1.sem = 'v'
  else if (c1.pctVentas <= 35) c1.sem = 'a'
  else c1.sem = 'r'
  c1.tendencia = c1.brecha == null ? null : c1.brecha >= 0 ? 'Positiva' : 'Bajo presión'

  // ---------- Bloque 2 · Variaciones y fugas de nómina ----------
  const b2 = S.b2
  const meses = [b2.nom1, b2.nom2, b2.nom3].filter(has)
  const c2: B2Result = {
    realProm: null, rango: null, desvVsBase: null, explicado: 0,
    noExplicado: null, proyAnual: 0, sem: 'n', ready: false,
  }
  c2.realProm = meses.length ? meses.reduce((a, b) => a + b, 0) / meses.length : null
  c2.rango = meses.length >= 2 ? Math.max(...meses) - Math.min(...meses) : null
  c2.desvVsBase = has(c2.realProm) && has(b2.nomBase) ? c2.realProm - b2.nomBase : null
  c2.explicado = (['bonos', 'horasExtra', 'eventual', 'ajustes'] as const)
    .reduce((a, k) => a + (has(b2[k]) ? (b2[k] as number) : 0), 0)
  c2.noExplicado = c2.desvVsBase == null ? null : Math.max(0, c2.desvVsBase - c2.explicado)
  c2.proyAnual = c2.noExplicado == null ? 0 : c2.noExplicado * 12
  c2.ready = has(b2.nomBase) && meses.length >= 1
  if (!has(b2.nomBase) || c2.noExplicado == null) c2.sem = 'n'
  else {
    const p = b2.nomBase > 0 ? (c2.noExplicado / b2.nomBase) * 100 : 0
    c2.sem = p <= 2 ? 'v' : p <= 5 ? 'a' : 'r'
  }

  // ---------- Bloque 3 · Costo de rotación ----------
  const b3 = S.b3
  const emp3 = S.b1.empleados ?? S.intake.empleados
  const c3: B3Result = {
    indice: null, reemplazo: null, vacante: null, rampa: null,
    porBaja: null, anual: 0, sem: 'n', ready: false,
  }
  c3.indice = has(b3.bajas) && has(emp3) && emp3 > 0 ? (b3.bajas / emp3) * 100 : null
  const f = has(b3.factorReemplazo) ? b3.factorReemplazo : 1.5
  c3.reemplazo = has(b3.sueldoProm) ? b3.sueldoProm * f : null
  c3.vacante = has(b3.sueldoProm) && has(b3.diasVacante) ? (b3.diasVacante / 30) * b3.sueldoProm : null
  c3.rampa = has(b3.sueldoProm) && has(b3.diasCap) ? (b3.diasCap / 30) * b3.sueldoProm * 0.5 : null
  c3.porBaja = has(b3.sueldoProm) ? (c3.reemplazo || 0) + (c3.vacante || 0) + (c3.rampa || 0) : null
  c3.anual = has(c3.porBaja) && has(b3.bajas) ? c3.porBaja * b3.bajas : 0
  c3.ready = has(b3.bajas) && has(b3.sueldoProm)
  if (c3.indice == null) c3.sem = 'n'
  else if (c3.indice <= 10) c3.sem = 'v'
  else if (c3.indice <= 20) c3.sem = 'a'
  else c3.sem = 'r'

  // ---------- Costo de no actuar (suma en vivo) ----------
  const total = (c2.proyAnual || 0) + (c3.anual || 0)

  return { b1: c1, b2: c2, b3: c3, total }
}
