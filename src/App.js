import { useState } from 'react'
import './App.css'

function App() {
  const [tekst, setTekst] = useState('')
  const [oppgaver, setOppgaver] = useState([])
  const [filter, setFilter] = useState('alle')

  const leggTil = () => {
    if (!tekst.trim()) return
    setOppgaver([...oppgaver, { id: Date.now(), tekst, ferdig: false }])
    setTekst('')
  }

  const slett = id => setOppgaver(oppgaver.filter(o => o.id !== id))

  const toggle = id =>
    setOppgaver(oppgaver.map(o =>
      o.id === id ? { ...o, ferdig: !o.ferdig } : o
    ))

  const vis =
    filter === 'aktive'
      ? oppgaver.filter(o => !o.ferdig)
      : filter === 'ferdige'
      ? oppgaver.filter(o => o.ferdig)
      : oppgaver

  const igjen = oppgaver.filter(o => !o.ferdig).length

  return (
    <div className="app">
      <h1>Min to-do liste</h1>

      <input
        value={tekst}
        onChange={e => setTekst(e.target.value)}
        placeholder="Skriv en oppgave..."
      />
      <button onClick={leggTil}>Legg til</button>

      <p>{igjen} av {oppgaver.length} igjen</p>

      <div>
        <button onClick={() => setFilter('alle')}>Alle</button>
        <button onClick={() => setFilter('aktive')}>Aktive</button>
        <button onClick={() => setFilter('ferdige')}>Ferdige</button>
      </div>

      <ul>
        {vis.map(o => (
          <li key={o.id}>
            <span
              onClick={() => toggle(o.id)}
              style={{
                textDecoration: o.ferdig ? 'line-through' : 'none'
              }}
            >
              {o.tekst}
            </span>

            <button onClick={() => slett(o.id)}>Slett</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App