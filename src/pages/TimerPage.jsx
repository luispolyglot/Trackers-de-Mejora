import { useState } from 'react'
import { Clock } from 'lucide-react'
import { VerticalTimer } from '../components/VerticalTimer'

const TimerPage = () => {
  const [activeTimerId, setActiveTimerId] = useState(null)
  
  const timers = [
    {
      id: 'inmersion',
      title: "Inmersión",
      initialMinutes: 8,
      color: "blue",
      icon: <Clock size={32} />
    },
    {
      id: 'creacion',
      title: "Creación", 
      initialMinutes: 3,
      color: "purple",
      icon: <Clock size={32} />
    },
    {
      id: 'activacion',
      title: "Activación",
      initialMinutes: 5,
      color: "green", 
      icon: <Clock size={32} />
    }
  ]

  const handleTimerStart = (timerId) => {
    setActiveTimerId(timerId)
  }

  const handleTimerEnd = (timerId) => {
    if (activeTimerId === timerId) {
      setActiveTimerId(null)
    }
  }

  return (
      <div className="max-w-5xl mx-auto flex flex-1 flex-col">
        
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 mb-8">
          <div className="flex items-center justify-center">
            <img 
              src="/logo.jpg" 
              alt="Logo" 
              className="w-16 h-16 rounded-full object-cover mr-4 shadow-md"
            />
            <div>
              <h1 className="text-2xl md:text-4xl font-bold text-gray-800">
                Cronómetro ICA
              </h1>
              <p className="text-gray-600 text-lg mt-2">
                Gestiona tu tiempo en cada fase del proceso
              </p>
            </div>
          </div>
        </div>

        {/* Timers Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 mb-12">
          {timers.map((timer, index) => (
            <VerticalTimer
              key={timer.id}
              id={timer.id}
              title={timer.title}
              initialMinutes={timer.initialMinutes}
              color={timer.color}
              icon={timer.icon}
              isOtherTimerActive={activeTimerId !== null && activeTimerId !== timer.id}
              onTimerStart={handleTimerStart}
              onTimerEnd={handleTimerEnd}
            />
          ))}
        </div>
      </div>
  )
}

export default TimerPage
