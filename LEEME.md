# Workshop · Rentabilidad del Recurso Humano — Vite + React

Diagnóstico ejecutivo en vivo para workshops de RRHH. El CEO llena bloques durante la sesión y el
sistema calcula, en tiempo real, presión de nómina, fugas, costo de rotación y el **costo de no
actuar**, hasta el diagnóstico con scorecard y plan de 90 días.

Primer corte funcional, **sin branding**. Bloques 1–3 con cálculo en vivo; 4–9 mapeados y listos
para activar.

## Dos versiones (misma app)

| Carpeta | Stack | Abrir en Cursor |
|---|---|---|
| `workshop-rrhh-ts/`  | Vite + React + **TypeScript** (TSX) | `cd workshop-rrhh-ts  && npm install && npm run dev` |
| `workshop-rrhh-jsx/` | Vite + React + **JSX**              | `cd workshop-rrhh-jsx && npm install && npm run dev` |

Ambas compilan idéntico (mismo bundle). Elige la que uses en tu proyecto de Cursor.

## Dónde meter mano

- `src/compute.*`    → toda la matemática por bloque (motor de cálculo)
- `src/blocks.*`     → contenido y campos capturados de los 9 bloques
- `src/presenters.*` → cómo se muestran resultados, semáforos y scorecard
- `src/styles.css`   → diseño neutro (light mode). El branding se agrega al final.

Cada README de carpeta trae el paso a paso para activar un bloque nuevo (4–9).
