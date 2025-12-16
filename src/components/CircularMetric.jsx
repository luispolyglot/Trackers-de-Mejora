// Componente para métricas circulares más compactas
const CircularMetric = ({ label, value, color, isMobile }) => {
  const radius = 35
  const circumference = 2 * Math.PI * radius
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (value / 100) * circumference

  return (
    <div className={`bg-white rounded-lg p-4 shadow-md border border-gray-100 justify-between items-center flex flex-row gap-6  ${isMobile && '!gap-2 !flex-col !p-2'}`}>
      <div className="relative inline-block">
        <svg width="90" height="90" className="transform -rotate-90">
          <circle
            cx="45"
            cy="45"
            r={radius}
            stroke="#f3f4f6"
            strokeWidth="6"
            fill="transparent"
          />
          <circle
            cx="45"
            cy="45"
            r={radius}
            stroke={color}
            strokeWidth="6"
            fill="transparent"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold" style={{ color }}>
            {value}%
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-1 text-end"> 
        <h3 className="font-semibold text-gray-500 text-xs uppercase tracking-wide mb-1">
          {label}
        </h3>
        <p className={`text-xl font-bold text-gray-800 ${isMobile && 'hidden'}`}>{value}%</p>
      </div>
    </div>
  )
}

export default CircularMetric
