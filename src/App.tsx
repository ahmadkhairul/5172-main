import React, { useState, useEffect, Suspense } from 'react'
import './App.css'

// Micro-frontend components
const EmployeeApp = React.lazy(() => import('employee/App'))
const EmployeeUIApp = React.lazy(() => import('employee_ui/App'))
const ExplorerUIApp = React.lazy(() => import('explorer_ui/App'))
// const WordleUIApp = React.lazy(() => import('wordle_ui/App'))

function App() {
  const [activeApp, setActiveApp] = useState('main')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time for micro-frontends
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  const renderMicroFrontend = () => {
    switch (activeApp) {
      case 'employee':
        return (
          <Suspense fallback={<div className="loading">Loading Employee App...</div>}>
            <EmployeeApp />
          </Suspense>
        )
      case 'employee_ui':
        return (
          <Suspense fallback={<div className="loading">Loading Employee UI...</div>}>
            <EmployeeUIApp />
          </Suspense>
        )
      case 'explorer_ui':
        return (
          <Suspense fallback={<div className="loading">Loading Explorer UI...</div>}>
            <ExplorerUIApp />
          </Suspense>
        )
      // case 'wordle_ui':
      //   return (
      //     <Suspense fallback={<div className="loading">Loading Wordle UI...</div>}>
      //       <WordleUIApp />
      //     </Suspense>
      //   )
      default:
        return (
          <div className="main-content">
            <h1>🚀 Explorer Main - Micro Frontend Hub</h1>
            <p>Welcome to the unified micro-frontend application!</p>
            <div className="app-grid">
              <div className="app-card" onClick={() => setActiveApp('employee')}>
                <h3>👥 Employee Management</h3>
                <p>React + Vite application for employee management</p>
              </div>
              <div className="app-card" onClick={() => setActiveApp('employee_ui')}>
                <h3>🎨 Employee UI</h3>
                <p>React + TypeScript + Vite UI components</p>
              </div>
              <div className="app-card" onClick={() => setActiveApp('explorer_ui')}>
                <h3>🔍 Explorer UI</h3>
                <p>Vue.js + Vite exploration interface</p>
              </div>
              {/* <div className="app-card" onClick={() => setActiveApp('wordle_ui')}>
                <h3>🎯 Wordle Game</h3>
                <p>Next.js + Vite word guessing game</p>
              </div> */}
            </div>
          </div>
        )
    }
  }

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading Micro Frontend Hub...</p>
      </div>
    )
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-brand" onClick={() => setActiveApp('main')}>
          🏠 Explorer Main
        </div>
        <div className="nav-links">
          <button 
            className={activeApp === 'employee' ? 'active' : ''} 
            onClick={() => setActiveApp('employee')}
          >
            Employee
          </button>
          <button 
            className={activeApp === 'employee_ui' ? 'active' : ''} 
            onClick={() => setActiveApp('employee_ui')}
          >
            Employee UI
          </button>
          <button 
            className={activeApp === 'explorer_ui' ? 'active' : ''} 
            onClick={() => setActiveApp('explorer_ui')}
          >
            Explorer UI
          </button>
          {/* <button 
            className={activeApp === 'wordle_ui' ? 'active' : ''} 
            onClick={() => setActiveApp('wordle_ui')}
          >
            Wordle
          </button> */}
        </div>
      </nav>
      
      <main className="main">
        {renderMicroFrontend()}
      </main>
    </div>
  )
}

export default App
