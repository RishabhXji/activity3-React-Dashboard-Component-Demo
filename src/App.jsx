import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'
import AuthPanel from './components/AuthPanel'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const handleLogin = () => setIsAuthenticated(true)
  const handleLogout = () => setIsAuthenticated(false)

  if (!isAuthenticated) {
    return (
      <div className="app-shell">
        <AuthPanel
          isAuthenticated={isAuthenticated}
          onLogin={handleLogin}
          onLogout={handleLogout}
        />
      </div>
    )
  }

  return (
    <div className="app-shell">
      <Header />
      <div className="dashboard-layout">
        <Sidebar />
        <MainContent />
      </div>
    </div>
  )
}

export default App
