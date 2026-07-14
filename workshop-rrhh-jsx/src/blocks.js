export const BLOCKS = [{
  num: '0',
  key: 'intake',
  nav: 'Información previa',
  title: 'Información previa',
  group: 'Captura inicial',
  intake: true
}, {
  num: '1',
  key: 'b1',
  nav: '¿Cuánto pesa tu nómina?',
  title: '¿Cuánto pesa tu nómina?',
  group: 'Diagnóstico de nómina',
  built: true,
  resultado: 'Diagnóstico de presión y productividad de la nómina',
  fields: [{
    k: 'ventasProm',
    t: 'money',
    label: 'Ventas promedio mensuales',
    hint: 'últimos 3 meses'
  }, {
    k: 'nominaProm',
    t: 'money',
    label: 'Nómina promedio mensual',
    hint: 'costo total'
  }, {
    k: 'empleados',
    t: 'int',
    label: 'Número total de empleados',
    hint: 'plantilla actual'
  }, {
    k: 'crecVentas',
    t: 'pct',
    label: 'Crecimiento de ventas',
    hint: '% anual aprox.'
  }, {
    k: 'crecNomina',
    t: 'pct',
    label: 'Crecimiento de nómina',
    hint: '% anual aprox.'
  }],
  pains: ['¿Tu nómina crece más rápido que tus ventas?', '¿Sabes cuánto vende o produce cada empleado?', '¿Conoces qué áreas generan valor y cuáles solo generan costo?', '¿Sabes si tienes sobreplantilla o falta de personal?', '¿Podrías crecer sin aumentar proporcionalmente tu nómina?']
}, {
  num: '2',
  key: 'b2',
  nav: 'Variaciones y fugas',
  title: 'Variaciones y fugas de nómina',
  group: 'Diagnóstico de nómina',
  built: true,
  resultado: 'Mapa de variaciones y fugas de nómina',
  fields: [{
    k: 'nomBase',
    t: 'money',
    label: 'Nómina base esperada',
    hint: 'mensual, sin extras'
  }, {
    k: 'nom1',
    t: 'money',
    label: 'Nómina real · mes 1'
  }, {
    k: 'nom2',
    t: 'money',
    label: 'Nómina real · mes 2'
  }, {
    k: 'nom3',
    t: 'money',
    label: 'Nómina real · mes 3'
  }, {
    k: 'bonos',
    t: 'money',
    label: 'Bonos y comisiones',
    hint: 'promedio mensual'
  }, {
    k: 'horasExtra',
    t: 'money',
    label: 'Horas extra',
    hint: 'promedio mensual'
  }, {
    k: 'eventual',
    t: 'money',
    label: 'Personal eventual',
    hint: 'promedio mensual'
  }, {
    k: 'ajustes',
    t: 'money',
    label: 'Ajustes / pagos extraordinarios',
    hint: 'promedio mensual'
  }],
  pains: ['¿Sabes por qué cambia tu nómina cada mes?', '¿Puedes explicar cada variación?', '¿Conoces cuánto pagas en horas extra?', '¿Sabes si existen pagos duplicados, extraordinarios o fuera de política?', '¿Tu empresa tiene alertas cuando la nómina se desvía?']
}, {
  num: '3',
  key: 'b3',
  nav: 'Costo de rotación',
  title: 'Costo de rotación',
  group: 'Fugas y rotación',
  built: true,
  resultado: 'Estimación del costo económico de la rotación',
  fields: [{
    k: 'bajas',
    t: 'int',
    label: 'Bajas del último año',
    hint: 'salidas totales'
  }, {
    k: 'sueldoProm',
    t: 'money',
    label: 'Sueldo promedio mensual',
    hint: 'posiciones que rotan'
  }, {
    k: 'diasVacante',
    t: 'days',
    label: 'Tiempo promedio de vacante',
    hint: 'días para cubrir'
  }, {
    k: 'diasCap',
    t: 'days',
    label: 'Tiempo de capacitación / rampa',
    hint: 'días a productividad'
  }, {
    k: 'factorReemplazo',
    t: 'num',
    label: 'Factor de reemplazo',
    hint: 'meses de sueldo · ajustable'
  }],
  pains: ['¿Conoces cuánto dinero pierdes cada vez que alguien renuncia?', '¿Sabes qué puestos concentran la rotación?', '¿Conoces cuánto tarda una persona nueva en ser productiva?', '¿Sabes cuánto negocio se pierde mientras una vacante permanece abierta?', '¿Estás resolviendo las causas de rotación o solo reemplazando personas?']
}, {
  num: '4',
  key: 'b4',
  nav: 'Cobertura de plantillas',
  title: 'Cobertura de plantillas',
  group: 'Fugas y rotación',
  resultado: 'Mapa de cobertura, impacto y vacantes críticas',
  datos: ['Número de vacantes', 'Tiempo promedio de cobertura', 'Áreas afectadas', 'Sueldo de las posiciones abiertas', 'Nivel de criticidad de cada vacante'],
  calcula: ['Días acumulados de vacantes abiertas', 'Costo estimado de posiciones sin cubrir', 'Áreas con mayor afectación', 'Vacantes críticas', 'Riesgo operativo y comercial'],
  pains: ['¿Sabes cuánto te cuesta cada día una vacante abierta?', '¿Conoces el tiempo real de cobertura?', '¿Sabes cuántas ventas o proyectos se retrasan por falta de personal?', '¿RRHH mide vacantes cubiertas o también el costo de no cubrirlas?', '¿Tienes puestos críticos sin plan de reemplazo?']
}, {
  num: '5',
  key: 'b5',
  nav: 'ROI de capacitación',
  title: 'Retorno de capacitación y DO',
  group: 'Fugas y rotación',
  resultado: 'Diagnóstico de retorno y control de la inversión en talento',
  datos: ['Inversión anual en capacitación', 'Inversión en clima, cultura y DO', 'Número de participantes', 'Principales programas realizados', 'Indicadores utilizados'],
  calcula: ['Inversión por empleado', '% de inversión sobre nómina', 'Programas con indicadores', 'Programas sin resultados medibles', 'Nivel de trazabilidad de la inversión'],
  pains: ['¿Conoces el ROI de Desarrollo Organizacional?', '¿Sabes qué cambió después de cada programa?', '¿Puedes vincular capacitación con productividad, ventas, rotación o calidad?', '¿Inviertes porque genera resultados o porque siempre se ha hecho?', '¿Sabes qué programas mantener, cambiar o eliminar?']
}, {
  num: '6',
  key: 'b6',
  nav: 'Rentabilidad por área',
  title: 'Productividad y rentabilidad por área',
  group: 'Estructura',
  resultado: 'Mapa ejecutivo de rentabilidad por área',
  datos: ['Número de personas', 'Costo aproximado de nómina', 'Resultado esperado', 'Cumplimiento de objetivos', 'Carga de trabajo', 'Dependencia del CEO', 'Nivel de medición'],
  calcula: ['Rentable y controlada', 'Productiva pero saturada', 'Costosa pero necesaria', 'Sobre / subdimensionada', 'Sin indicadores', 'Dependiente del CEO', 'Crítica para intervenir'],
  pains: ['¿Qué área tiene más personas de las que necesita?', '¿Qué área no entrega resultados medibles?', '¿Qué gerente controla realmente su nómina?', '¿Qué áreas dependen del CEO para funcionar?', '¿Dónde pagas estructura sin recibir resultados?']
}, {
  num: '7',
  key: 'b7',
  nav: 'Scorecard RRH',
  title: 'Scorecard de Rentabilidad del RH',
  group: 'Estructura',
  resultado: 'Índice de Rentabilidad del Recurso Humano',
  datos: ['Presión de nómina', 'Productividad', 'Variaciones de nómina', 'Rotación', 'Cobertura de vacantes', 'Rentabilidad por área', 'Desarrollo Organizacional', 'Calidad de información', 'Fortaleza de mandos', 'Dependencia del CEO'],
  calcula: ['Semáforo por dimensión', 'Nivel de control', 'Impacto económico', 'Riesgo', 'Urgencia'],
  pains: []
}, {
  num: '8',
  key: 'b8',
  nav: 'Costo de no actuar',
  title: 'Costo de no actuar',
  group: 'Cierre',
  resultado: 'Tu empresa podría estar perdiendo anualmente',
  datos: ['Costo estimado de rotación', 'Costo de vacantes abiertas', 'Variaciones de nómina', 'Inversión sin ROI comprobado', 'Ineficiencias de productividad', 'Riesgos de estructura'],
  calcula: ['Suma ejecutiva del tamaño del problema'],
  pains: []
}, {
  num: '9',
  key: 'b9',
  nav: 'Plan de 90 días',
  title: 'Plan de trabajo de 90 días',
  group: 'Cierre',
  resultado: '3 a 5 iniciativas prioritarias',
  datos: [],
  calcula: [],
  pains: []
}];
