import { useState } from 'react'
import AdvancedCounter from './components/AdvancedCounter/AdvancedCounter.tsx'
import './App.css'

function App() {

  return (
    <>
    <div className="app-container">
      <header className="app-header">
        <h1>React State & Effects Lab</h1>
      </header>
      
      <main>
        <AdvancedCounter />
      </main>
    </div>
    </>
  )
}

export default App
