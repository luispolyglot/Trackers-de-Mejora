import { BarChart3, Clock } from 'lucide-react'

const Navbar = ({ currentPage, setCurrentPage }) => {
  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full md:w-auto md:px-0">
      <div className="bg-white rounded-full shadow-2xl border border-gray-200 py-2 px-3 flex items-center gap-2 w-full md:w-auto justify-center md:justify-start">
        
        {/* Botón Gráficos */}
        <button
          onClick={() => setCurrentPage('graphs')}
          className={`flex items-center gap-2 px-4 py-3 rounded-full transition-all duration-300 w-full md:w-auto justify-center md:justify-start ${
            currentPage === 'graphs'
              ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg scale-105'
              : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
          }`}
        >
          <BarChart3 size={20} />
          <span className="font-medium text-sm">Gráficos</span>
        </button>

        {/* Separador */}
        <div className="w-px h-8 bg-gray-200"></div>

        {/* Botón Cronómetros */}
        <button
          onClick={() => setCurrentPage('timers')}
          className={`flex items-center gap-2 px-4 py-3 rounded-full transition-all duration-300 w-full md:w-auto justify-center md:justify-start ${
            currentPage === 'timers'
              ? 'bg-gradient-to-r from-green-500 to-teal-600 text-white shadow-lg scale-105'
              : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
          }`}
        >
          <Clock size={20} />
          <span className="font-medium text-sm">Cronómetro ICA</span>
        </button>

      </div>
    </div>
  )
}

export default Navbar
