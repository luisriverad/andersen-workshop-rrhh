import type { Sem } from './types'

export const has = (v: number | null | undefined): v is number =>
  v != null && !isNaN(v)

export const money = (n: number | null | undefined): string =>
  !has(n) ? '—' : '$' + Math.round(n).toLocaleString('en-US')

export const money0 = (n: number | null | undefined): string =>
  '$' + Math.round(n || 0).toLocaleString('en-US')

export const pct = (n: number | null | undefined): string =>
  !has(n) ? '—' : n.toFixed(1) + '%'

export const num = (n: number | null | undefined): string =>
  !has(n) ? '—' : n.toLocaleString('en-US', { maximumFractionDigits: 1 })

export const semLabel = (s: Sem): string =>
  ({ v: 'Verde', a: 'Ámbar', r: 'Rojo', n: 'Sin datos' }[s])
