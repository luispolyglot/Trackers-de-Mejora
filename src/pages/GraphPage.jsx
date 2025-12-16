import { useState, useRef } from 'react'
import { toPng } from 'html-to-image'
import { User, BarChart3, Download, ArrowLeft, Clock2 } from 'lucide-react'
import CircularMetric from '../components/CircularMetric'
import CompactBarChart from '../components/CompactBarChart'
import DownloadableChart from '../components/DownloadableChart'
import { getMetricColor } from '../utils/colorUtils'
import { HorizontalTimer } from '../components/HorizontalTimer'

// Componente visual solo para mobile sin descarga
const MobileVisualChart = ({ userName, metrics, getMetricColor }) => (
  <div className="bg-white p-4 rounded-lg">
    <div className="flex flex-col w-full gap-4 items-center justify-center">
      {/* Header compacto con logo */}
      <div className="flex items-center justify-center mb-2">
        <img 
          src="/logo.jpg" 
          alt="Logo" 
          className="w-12 h-12 rounded-full object-cover mr-3"
        />
        <div className="text-start min-w-0">
          <h1 className="text-xl font-bold text-gray-800 truncate">
            Gráfica de Trackers{userName && ` — ${userName}`}
          </h1>
          <p className="text-gray-600 text-sm">
            Pronunciación, Fluidez e Improvisación
          </p>
        </div>
      </div>

      {/* Leyenda compacta */}
      <div className="flex justify-center mb-4">
        <div className="flex items-center space-x-4 bg-gray-50 px-4 py-2 rounded-md">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-red-500 mr-1"></div>
            <span className="text-xs text-gray-600">Insuficiente</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-orange-500 mr-1"></div>
            <span className="text-xs text-gray-600">Suficiente</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-yellow-500 mr-1"></div>
            <span className="text-xs text-gray-600">Adecuado</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-green-500 mr-1"></div>
            <span className="text-xs text-gray-600">Óptimo</span>
          </div>
        </div>
      </div>
    </div>
    {/* Resumen visual compacto */}
    <div className="mb-6">
      <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto">
        {metrics.map((metric, index) => (
          <CircularMetric
            key={index}
            label={metric.label}
            value={metric.value}
            color={getMetricColor(metric.value, metric.label)}
            isMobile={true}
          />
        ))}
      </div>
    </div>

    {/* Gráfico de barras compacto */}
    <CompactBarChart data={metrics} />
  </div>
)

const GraphPage = () => {
  const [showChart, setShowChart] = useState(false)
  const [userName, setUserName] = useState('')
  const [metrics, setMetrics] = useState([
    { label: 'PRONUNCIACIÓN', value: 96.9 },
    { label: 'FLUIDEZ', value: 73.2 },
    { label: 'IMPROVISACIÓN', value: 8.9 }
  ])

  const [inputValues, setInputValues] = useState({
    pronunciacion: 96.9,
    fluidez: 73.2,
    improvisacion: 8.9
  })

  const chartRef = useRef(null)


  const handleInputChange = (field, value) => {
    const numValue = Math.max(0, Math.min(100, parseFloat(value) || 0))
    setInputValues(prev => ({ ...prev, [field]: numValue }))
  }

  const generateChart = () => {
    setMetrics([
      { label: 'PRONUNCIACIÓN', value: inputValues.pronunciacion },
      { label: 'FLUIDEZ', value: inputValues.fluidez },
      { label: 'IMPROVISACIÓN', value: inputValues.improvisacion }
    ])
    setShowChart(true)
  }

  const downloadChart = async () => {
    if (chartRef.current) {
      try {
        const dataUrl = await toPng(chartRef.current, {
          backgroundColor: '#ffffff',
          pixelRatio: 2,
          quality: 1.0,
          width: 1000,
          height: 600
        })
        
        const link = document.createElement('a')
        link.download = `grafica-trackers-${userName || 'usuario'}.png`
        link.href = dataUrl
        link.click()
      } catch (error) {
        console.error('Error al descargar:', error)
        alert('Error al generar la imagen')
      }
    }
  }

  const goBack = () => {
    setShowChart(false)
  }

  if (showChart) {
    return (
        <div className="max-w-5xl mx-auto">
          {/* Botón de regresar */}
          <button
            onClick={goBack}
            className="mb-4 flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-700 font-medium py-2 px-4 rounded-lg shadow-sm border border-gray-200 transition-colors text-sm"
          >
            <ArrowLeft size={16} />
            Volver a editar
          </button>

          {/* Componente descargable - siempre renderizado para captura */}
          <div className="justify-center md:flex absolute md:relative -left-[9999px] md:left-0">
            <div ref={chartRef}>
              <DownloadableChart 
                userName={userName}
                metrics={metrics}
                getMetricColor={getMetricColor}
              />
            </div>
          </div>

          {/* Componente visual solo para mobile sin descarga */}
          <div className="flex justify-center md:hidden">
              <MobileVisualChart 
                userName={userName}
                metrics={metrics}
                getMetricColor={getMetricColor}
              />
          </div>

          {/* Botón de descarga */}
          <div className="text-center mt-6">
            <button
              onClick={downloadChart}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition-colors flex items-center gap-2 mx-auto"
            >
              <Download size={18} />
              Descargar Gráfico
            </button>
          </div>
        </div>
    )
  }

  return (
      <div className="max-w-5xl mx-auto flex flex-1 flex-col">
        {/* Header con logo */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 mb-4">
          <div className="flex items-start justify-center">
            <img 
              src="/logo.jpg" 
              alt="Logo" 
              className="size-14 md:size-20 rounded-full object-cover mr-4 md:mr-6 shadow-md"
            />
            <div className="text-center">
              <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-2">
                Genera tu gráfica de Trackers ICA
              </h1>
              <p className="text-gray-600 text-sm md:text-lg">
                Crea visualizaciones profesionales de tus métricas de comunicación
              </p>
            </div>
          </div>
        </div>
          <HorizontalTimer 
            id="pronunciacion"
            title="Cronómetro de 1 minuto para las actividades del Tracker"
            initialMinutes={1}
            icon={<Clock2 size={20} />}
            isOtherTimerActive={false}
            onTimerStart={(v) => {console.log(v)}}
            onTimerEnd={(v) => {console.log(v)}}
          />
        {/* Formulario de entrada */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 mt-4">
          <div className="flex items-center gap-3 mb-6">
            <BarChart3 size={28} className="text-blue-500" />
            <h2 className="text-2xl font-bold text-gray-800">Configura tu gráfico</h2>
          </div>
          
          {/* Input de usuario (opcional) */}
          <div className="mb-8 bg-gray-50 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-3">
              <User size={20} className="text-gray-500" />
              <label className="block text-sm font-semibold text-gray-700">
                Nombre del usuario (opcional)
              </label>
            </div>
            <input
              type="text"
              placeholder="Ej: Juan Pérez"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Inputs de métricas */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-green-50 rounded-lg p-6 border border-green-200">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                📢 Pronunciación (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={inputValues.pronunciacion}
                onChange={(e) => handleInputChange('pronunciacion', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg font-semibold text-center"
              />
            </div>
            
            <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                💬 Fluidez (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={inputValues.fluidez}
                onChange={(e) => handleInputChange('fluidez', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg font-semibold text-center"
              />
            </div>
            
            <div className="bg-purple-50 rounded-lg p-6 border border-purple-200">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                🎭 Improvisación (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={inputValues.improvisacion}
                onChange={(e) => handleInputChange('improvisacion', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg font-semibold text-center"
              />
            </div>
          </div>
          
          {/* Botón de generar */}
          <div className="text-center">
            <button
              onClick={generateChart}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-4 px-12 rounded-lg shadow-xl transform transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300 text-lg"
            >
              🚀 Generar Gráfico
            </button>
          </div>
        </div>
      </div>
  )
}

export default GraphPage
