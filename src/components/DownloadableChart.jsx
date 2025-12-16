import CircularMetric from './CircularMetric'
import CompactBarChart from './CompactBarChart'

// Componente descargable separado
const DownloadableChart = ({ userName, metrics, getMetricColor }) => (
  <div className="bg-white p-6 rounded-lg" style={{ width: '1000px', minHeight: '600px' }}>
    <div className="flex flex-row w-full gap-4 items-center justify-between">
      {/* Header compacto con logo */}
      <div className="flex items-center justify-center mb-6">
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
      <div className="flex justify-center mb-6">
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
          />
        ))}
      </div>
    </div>

    {/* Gráfico de barras compacto */}
    <CompactBarChart data={metrics} />
  </div>
)

export default DownloadableChart
