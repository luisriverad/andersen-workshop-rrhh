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

/** Simula la latencia de un modelo para que la UI muestre el estado "Analizando…". */
const delay = ms => new Promise(r => setTimeout(r, ms));

const nivelTexto = level => level <= 2 ? 'Prácticamente no hay control: se opera a ciegas y cualquier desviación pasa inadvertida.' : level <= 4 ? 'El control es bajo y poco confiable; las decisiones aún se toman por intuición.' : level <= 6 ? 'Hay control parcial: se mide algo, pero con huecos por donde se escapan fugas.' : level <= 8 ? 'El control es bueno; conviene afinar umbrales y frecuencia de revisión.' : 'El control es alto; el foco es sostenerlo y automatizar la alerta.';

export async function analyzePainPoint({ question, context, level = 5, levelLabel, metrics = [] }) {
  await delay(650);
  const marco = context ? ` en «${context}»` : '';
  const riesgo = level <= 3 ? 'alto' : level <= 6 ? 'moderado' : 'contenido';
  const cifras = metrics.length ? `Cruzando con lo capturado (${metrics.slice(0, 6).map(m => `${m.label}: ${m.value}`).join(' · ')}), ` : 'Cuando se capturen las cifras del bloque, ';
  const recomendacion = level <= 3 ? 'Recomendación. Empezar por lo básico: definir el indicador, medirlo con los últimos 3 meses y ponerle un umbral de alerta. Sin ese piso, el resto de las decisiones de nómina se toman a ciegas.' : level <= 6 ? 'Recomendación. Cerrar los huecos de medición y estandarizar la revisión mensual, para que las fugas parciales dejen de escaparse.' : 'Recomendación. Formalizar la alerta automática y mover el foco de control reactivo hacia optimización de la nómina.';
  return [
    `Autoevaluación${marco}: ${levelLabel ?? level + '/10'} → riesgo ${riesgo}. ${nivelTexto(level)}`,
    `${cifras}la pregunta "${question}" deja de ser abstracta: permite dimensionar el problema real y priorizar dónde actuar primero.`,
    recomendacion,
  ].join('\n\n');
}

/* ------------------------------------------------------------------
 * Cómo conectar la API real (referencia — no activo aún):
 *
 * export async function analyzePainPoint({ question, context }) {
 *   const res = await fetch('https://api.anthropic.com/v1/messages', {
 *     method: 'POST',
 *     headers: {
 *       'content-type': 'application/json',
 *       'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY,
 *       'anthropic-version': '2023-06-01',
 *     },
 *     body: JSON.stringify({
 *       model: 'claude-sonnet-5',
 *       max_tokens: 400,
 *       messages: [{
 *         role: 'user',
 *         content: `Eres consultor de Andersen. Analiza este pain point de RRHH` +
 *                  `${context ? ` (${context})` : ''} en 3 párrafos ejecutivos ` +
 *                  `(diagnóstico, impacto, primer paso): "${question}"`,
 *       }],
 *     }),
 *   });
 *   const data = await res.json();
 *   return data.content?.[0]?.text ?? '';
 * }
 *
 * Nota: llamar la API directo desde el navegador expone la key. Para
 * producción conviene un pequeño backend/proxy que guarde la key.
 * ------------------------------------------------------------------ */
