# Workshop · Rentabilidad del Recurso Humano

Diagnóstico ejecutivo en vivo. El CEO llena bloques de datos durante el workshop y el sistema
calcula, en tiempo real, la presión de nómina, las fugas, el costo de rotación y el **costo de no
actuar**, hasta armar un diagnóstico ejecutivo con scorecard y plan de 90 días.

> Primer corte funcional, **sin branding**. Bloques 1–3 con cálculo en vivo; 4–9 mapeados y listos
> para activar.

## Correr en local

```bash
npm install
npm run dev
```

Abre la URL que imprime Vite (por defecto http://localhost:5173).

```bash
npm run build     # genera /dist
npm run preview   # sirve el build
```

## Estructura

```
src/
  main.jsx                 punto de entrada
  App.jsx                  estado + ruteo de vistas
  styles.css               diseño (neutro, light mode, sin branding)
  types.js                 tipos y estado inicial
  format.js                helpers de formato ($ / % / número)
  compute.js               MOTOR DE CÁLCULO — toda la matemática por bloque
  blocks.js                CONFIG DE BLOQUES — contenido y campos capturados
  presenters.js            mapea resultados a filas, semáforos y scorecard
  useAnimatedNumber.js     hook del contador animado
  components/
    Sidebar.jsx            nav + anillo de progreso + dots de estado
    TopBar.jsx             barra superior + contador "costo de no actuar"
    Fields.jsx             CaptureField / OutputRow / ResultStrip / Pains
    Views.jsx              Intake / Block / Ref / Diag
```

## Cómo activar un bloque nuevo (4–9)

1. En `types.js`: agrega el sub-objeto de estado del bloque (ej. `b4: { ... }`) e inclúyelo en `initialState`.
2. En `blocks.js`: cambia el bloque a `built: true` y define sus `fields`.
3. En `compute.js`: agrega su cálculo dentro de `compute()` y súmalo al `total` si aplica.
4. En `presenters.js`: agrega su caso en `blockView()` (filas + semáforo).

Nada de branding todavía: paleta neutra, sin logos ni footers. Se agrega al final.
