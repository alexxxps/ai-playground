import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('dark', isDarkMode)
  }, [isDarkMode])

  return (
    <main className="app">
      <div className="app-header">
        <h1>Counter App</h1>
        <button
          className="toggle-button"
          onClick={() => setIsDarkMode((currentMode) => !currentMode)}
        >
          {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>

      <div className="card">
        <p className="count-label">Current Count</p>
        <p className="count-value">{count}</p>
        <button
          className="counter-button"
          onClick={() => setCount((currentCount) => currentCount + 1)}
        >
          Increment Counter
        </button>
      </div>

      <p className="mode-text">Current theme: {isDarkMode ? 'Dark' : 'Light'}</p>
    </main>
  )
}

export default App
