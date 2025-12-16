import { useState } from 'react'
import Navbar from './components/Navbar'
import GraphPage from './pages/GraphPage'
import TimerPage from './pages/TimerPage'
import Credits from './components/Credits'

function App() {
  const [currentPage, setCurrentPage] = useState('graphs')

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'graphs':
        return <GraphPage />
      case 'timers':
        return <TimerPage />
      default:
        return <GraphPage />
    }
  }

  return (
    <div className="relative min-h-dvh flex bg-gray-50 pt-24 md:pt-18 pb-4 px-4">
      {/* Contenido principal */}
      {renderCurrentPage()}
      
      {/* Navbar flotante */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {/* Footer */}
      <Credits />
    </div>
  )
}

export default App