export const has = v => v != null && !isNaN(v);
export const money = n => !has(n) ? '—' : '$' + Math.round(n).toLocaleString('en-US');
export const money0 = n => '$' + Math.round(n || 0).toLocaleString('en-US');
export const pct = n => !has(n) ? '—' : n.toFixed(1) + '%';
export const num = n => !has(n) ? '—' : n.toLocaleString('en-US', {
  maximumFractionDigits: 1
});
export const semLabel = s => ({
  v: 'Verde',
  a: 'Ámbar',
  r: 'Rojo',
  n: 'Sin datos'
})[s];
