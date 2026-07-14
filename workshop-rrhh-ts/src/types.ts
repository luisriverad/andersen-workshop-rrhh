export type Sem = 'v' | 'a' | 'r' | 'n'

export type FieldType = 'money' | 'int' | 'pct' | 'days' | 'num'

export interface Field {
  k: string
  t: FieldType
  label: string
  hint?: string
}

export interface Block {
  num: string
  key: string
  nav: string
  title: string
  group?: string
  intake?: boolean
  built?: boolean
  resultado?: string
  fields?: Field[]
  pains?: string[]
  datos?: string[]
  calcula?: string[]
}

export interface State {
  intake: { empleados: number | null }
  b1: {
    ventasProm: number | null
    nominaProm: number | null
    empleados: number | null
    crecVentas: number | null
    crecNomina: number | null
  }
  b2: {
    nomBase: number | null
    nom1: number | null
    nom2: number | null
    nom3: number | null
    bonos: number | null
    horasExtra: number | null
    eventual: number | null
    ajustes: number | null
  }
  b3: {
    bajas: number | null
    sueldoProm: number | null
    diasVacante: number | null
    diasCap: number | null
    factorReemplazo: number | null
  }
}

export type BlockKey = keyof Omit<State, never>

export const initialState: State = {
  intake: { empleados: null },
  b1: { ventasProm: null, nominaProm: null, empleados: null, crecVentas: null, crecNomina: null },
  b2: { nomBase: null, nom1: null, nom2: null, nom3: null, bonos: null, horasExtra: null, eventual: null, ajustes: null },
  b3: { bajas: null, sueldoProm: null, diasVacante: null, diasCap: null, factorReemplazo: 1.5 },
}
