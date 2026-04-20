import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'

function App() {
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
