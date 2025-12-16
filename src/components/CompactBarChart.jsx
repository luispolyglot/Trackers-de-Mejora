import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, LabelList, CartesianGrid, Tooltip } from 'recharts'
import { getMetricColor } from '../utils/colorUtils'

// Componente para el gráfico de barras más compacto
const CompactBarChart = ({ data }) => {
  const chartData = data.map(item => ({
    name: item.label,
    value: item.value,
    color: getMetricColor(item.value, item.label)
  }))

  return (
    <div className="bg-white rounded-lg md:p-6 p-2 shadow-md border border-gray-100">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData} margin={{ top: 35, right: 15, left: 15, bottom: 15 }}>
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke="#f1f5f9" 
            horizontal={true} 
            vertical={false} 
          />
          <XAxis 
            dataKey="name" 
            tick={{ fontSize: 12, fill: '#6b7280' }}
            axisLine={{ stroke: '#e5e7eb' }}
            tickLine={{ stroke: '#e5e7eb' }}
          />
          <YAxis 
            domain={[0, 100]}
            tick={{ fontSize: 12, fill: '#6b7280' }}
            axisLine={{ stroke: '#e5e7eb' }}
            tickLine={{ stroke: '#e5e7eb' }}
          />
          <Tooltip
            formatter={(value, name) => [`${value}%`, 'Porcentaje']}
            labelFormatter={(label) => `Métrica: ${label}`}
            contentStyle={{
              backgroundColor: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              fontSize: '14px'
            }}
            cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }}
          />
          <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={60}>
            <LabelList 
              dataKey="value" 
              position="top" 
              formatter={(value) => `${value}%`}
              style={{ 
                fill: '#374151', 
                fontSize: '14px', 
                fontWeight: 'bold'
              }}
            />
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default CompactBarChart
