/* ------------------------------------------------------------------
 * Análisis de pain points con IA.
 *
 * Por ahora es un STUB local: sin costo, sin API key, sin red.
 * Genera un análisis ejecutivo básico a partir de la pregunta.
 *
 * Para conectar la IA real (Claude), reemplazar SOLO el cuerpo de
 * analyzePainPoint por la llamada a la API — la firma no cambia, así
 * que ningún componente se toca. Ejemplo al final del archivo.
 * ------------------------------------------------------------------ */

export interface Metric {
  label: string
  value: string
}

export interface PainAnalysisInput {
  question: string
  context?: string
  /** Autoevaluación 0 = cero control … 10 = control total (slider). */
  level?: number
  levelLabel?: string
  /** Datos cuantitativos del bloque (capturados + calculados). */
  metrics?: Metric[]
}

/** Simula la latencia de un modelo para que la UI muestre el estado "Analizando…". */
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

const nivelTexto = (level: number): string =>
  level <= 2
    ? 'Prácticamente no hay control: se opera a ciegas y cualquier desviación pasa inadvertida.'
    : level <= 4
    ? 'El control es bajo y poco confiable; las decisiones aún se toman por intuición.'
    : level <= 6
    ? 'Hay control parcial: se mide algo, pero con huecos por donde se escapan fugas.'
    : level <= 8
    ? 'El control es bueno; conviene afinar umbrales y frecuencia de revisión.'
    : 'El control es alto; el foco es sostenerlo y automatizar la alerta.'

export async function analyzePainPoint({
  question,
  context,
  level = 5,
  levelLabel,
  metrics = [],
}: PainAnalysisInput): Promise<string> {
  await delay(650)
  const marco = context ? ` en «${context}»` : ''
  const riesgo = level <= 3 ? 'alto' : level <= 6 ? 'moderado' : 'contenido'
  const cifras = metrics.length
    ? `Cruzando con lo capturado (${metrics
        .slice(0, 6)
        .map((m) => `${m.label}: ${m.value}`)
        .join(' · ')}), `
    : 'Cuando se capturen las cifras del bloque, '

  const recomendacion =
    level <= 3
      ? 'Recomendación. Empezar por lo básico: definir el indicador, medirlo con los últimos 3 meses y ponerle un umbral de alerta. Sin ese piso, el resto de las decisiones de nómina se toman a ciegas.'
      : level <= 6
      ? 'Recomendación. Cerrar los huecos de medición y estandarizar la revisión mensual, para que las fugas parciales dejen de escaparse.'
      : 'Recomendación. Formalizar la alerta automática y mover el foco de control reactivo hacia optimización de la nómina.'

  return [
    `Autoevaluación${marco}: ${levelLabel ?? level + '/10'} → riesgo ${riesgo}. ${nivelTexto(level)}`,
    `${cifras}la pregunta "${question}" deja de ser abstracta: permite dimensionar el problema real y priorizar dónde actuar primero.`,
    recomendacion,
  ].join('\n\n')
}

/* ------------------------------------------------------------------
 * Cómo conectar la API real (referencia — no activo aún):
 *
 * export async function analyzePainPoint({ question, context, level, levelLabel, metrics = [] }: PainAnalysisInput) {
 *   const datos = metrics.map(m => `- ${m.label}: ${m.value}`).join('\n') || '(sin cifras aún)'
 *   const res = await fetch('https://api.anthropic.com/v1/messages', {
 *     method: 'POST',
 *     headers: {
 *       'content-type': 'application/json',
 *       'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY,
 *       'anthropic-version': '2023-06-01',
 *     },
 *     body: JSON.stringify({
 *       model: 'claude-sonnet-5',
 *       max_tokens: 500,
 *       messages: [{
 *         role: 'user',
 *         content: `Eres consultor de Andersen en un workshop de rentabilidad de RRHH` +
 *                  `${context ? ` (bloque: ${context})` : ''}.\n` +
 *                  `Pain point: "${question}"\n` +
 *                  `Autoevaluación del CEO (0=sin control, 4=bajo control): ${level} (${levelLabel}).\n` +
 *                  `Datos del bloque:\n${datos}\n\n` +
 *                  `Da un análisis ejecutivo en 3 párrafos (diagnóstico usando las cifras, ` +
 *                  `impacto económico, y recomendación acorde al nivel de control).`,
 *       }],
 *     }),
 *   })
 *   const data = await res.json()
 *   return data.content?.[0]?.text ?? ''
 * }
 *
 * Nota: llamar la API directo desde el navegador expone la key. Para
 * producción conviene un pequeño backend/proxy que guarde la key.
 * ------------------------------------------------------------------ */
