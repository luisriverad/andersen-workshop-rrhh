import { useMemo, useState } from 'react'
import { initialState } from './types'
import type { State, BlockKey } from './types'
import { BLOCKS } from './blocks'
import { compute } from './compute'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { IntakeView, BlockView, RefView, DiagView, CHECKLIST } from './components/Views'

export default function App() {
  const [state, setState] = useState<State>(initialState)
  const [view, setView] = useState<string>('intake')
  const [checks, setChecks] = useState<boolean[]>(() => CHECKLIST.map(() => false))

  const results = useMemo(() => compute(state), [state])

  const toggleCheck = (i: number) =>
    setChecks((prev) => prev.map((v, idx) => (idx === i ? !v : v)))

  const update = (bk: BlockKey, k: string, v: number | null) => {
    setState((prev) => ({
      ...prev,
      [bk]: { ...prev[bk], [k]: v },
    }))
  }

  const navigate = (key: string) => {
    setView(key)
    window.scrollTo(0, 0)
  }

  const block = BLOCKS.find((b) => b.key === view)

  let eyebrow = 'Diagnóstico'
  let title = 'Diagnóstico ejecutivo'
  if (block) {
    eyebrow = `Bloque ${block.num}`
    title = block.title
  }

  return (
    <div className="app">
      <Sidebar view={view} onNavigate={navigate} results={results} />
      <main className="main">
        <TopBar eyebrow={eyebrow} title={title} total={results.total} />
        <div className="content">
          {view === 'diag' ? (
            <DiagView results={results} />
          ) : block?.intake ? (
            <IntakeView checks={checks} onToggle={toggleCheck} />
          ) : block?.built ? (
            <BlockView block={block} state={state} results={results} onChange={update} />
          ) : block ? (
            <RefView block={block} />
          ) : null}
        </div>
        <footer className="foot">
          <span className="powered">Powered by <b>AXON B2B</b></span>
          <span className="foot-sep" />
          <span className="foot-rc">
            <span className="foot-rc-lbl">Un programa de</span>
            <img src="/rc-forums.png" alt="RC Forums · Business Boards" />
          </span>
        </footer>
      </main>
    </div>
  )
}
