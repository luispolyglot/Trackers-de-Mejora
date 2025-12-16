import React from 'react'
import { Play, Plus, Square } from 'lucide-react'
import { useTimer } from '../hooks/useTimer'

export const VerticalTimer = ({ id, title, initialMinutes, color, icon, isOtherTimerActive, onTimerStart, onTimerEnd }) => {
    const { timeLeft, isActive, isFinished, startTimer, stopTimer, addTime, getProgressPercentage, formatTime } = useTimer(initialMinutes, onTimerEnd, onTimerStart, isOtherTimerActive, id)
  
    const classesByColor = {
      blue: {
        isActiveBorder: 'border-blue-400',
        isActiveBg: 'bg-blue-100',
        isActiveText: 'text-blue-600',
        isActiveStroke: '#3b82f6',
        inactiveButton: 'bg-blue-700 hover:bg-blue-800'
      },
      purple: {
        isActiveBorder: 'border-purple-400',
        isActiveBg: 'bg-purple-100',
        isActiveText: 'text-purple-600',
        isActiveStroke: '#8b5cf6',
        inactiveButton: 'bg-purple-700 hover:bg-purple-800'
      },
      green: {
        isActiveBorder: 'border-green-400',
        isActiveBg: 'bg-green-100',
        isActiveText: 'text-green-600',
        isActiveStroke: '#10b981',
        inactiveButton: 'bg-green-700 hover:bg-green-800'
      }
    }

    return (
      <div className={`bg-white rounded-xl shadow-xl border-2 p-8 text-center transition-all duration-300 ${
        isFinished ? 'border-green-400 bg-green-50' :
        isActive ? classesByColor[color].isActiveBorder : 'border-gray-200'
      }`}>
        
        {/* Icono y título */}
        <div className="mb-6">
          <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
            isFinished ? 'bg-green-100 text-green-600' :
            isActive ? `${classesByColor[color].isActiveBg} ${classesByColor[color].isActiveText}` : 'bg-gray-100 text-gray-500'
          }`}>
            {icon}
          </div>
          <h3 className="text-2xl font-bold text-gray-800">{title}</h3>
          <p className="text-sm text-gray-500 mt-1">{initialMinutes} minutos</p>
        </div>
  
        {/* Círculo de progreso */}
        <div className="relative inline-block mb-6">
          <svg width="200" height="200" className="transform -rotate-90">
            <circle
              cx="100"
              cy="100"
              r="85"
              stroke="#e5e7eb"
              strokeWidth="12"
              fill="transparent"
            />
            <circle
              cx="100"
              cy="100"
              r="85"
              stroke={isFinished ? '#10b981' : isActive ? classesByColor[color].isActiveStroke : '#e5e7eb'}
              strokeWidth="12"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 85}
              strokeDashoffset={2 * Math.PI * 85 - (getProgressPercentage() / 100) * 2 * Math.PI * 85}
              strokeLinecap="round"
              className="transition-all duration-300 ease-in-out"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className={`text-4xl font-bold ${
                isFinished ? 'text-green-600' :
                isActive ? `${classesByColor[color].isActiveText}` : 'text-gray-700'
              }`}>
                {formatTime(timeLeft)}
              </div>
              <div className="text-sm text-gray-500 mt-1">
                {isFinished ? '¡Completado!' : 
                 isActive ? 'En progreso' : 'Listo para iniciar'}
              </div>
            </div>
          </div>
        </div>
  
        {/* Botones */}
        <div className="space-y-4">
          {/* Botón principal */}
          {!isActive && !isFinished && (
            <button
              onClick={startTimer}
              disabled={isOtherTimerActive}
              className={`w-full md:min-w-[240px] text-white font-bold py-4 px-8 rounded-xl shadow-lg transform transition-all duration-200 flex items-center justify-center gap-2 ${
                isOtherTimerActive 
                  ? 'bg-gray-400 cursor-not-allowed opacity-50' 
                  : `${classesByColor[color].inactiveButton} hover:scale-105`
              }`}
            >
              <Play size={20} />
              {isOtherTimerActive ? 'Otro timer activo' : `Iniciar ${title}`}
            </button>
          )}
  
          {/* Botón de detener (solo cuando está activo) */}
          {isActive && (
            <button
              onClick={stopTimer}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105 flex items-center justify-center gap-2"
            >
              <Square size={20} />
              Detener {title}
            </button>
          )}
  
          {isFinished && (
            <div className="bg-green-100 text-green-800 py-3 px-6 rounded-lg font-semibold">
              ✅ Timer completado
            </div>
          )}
  
          {/* Botones de agregar tiempo */}
          {(isActive || isFinished) && (
            <div className="flex gap-3">
              <button
                onClick={() => addTime(10)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Plus size={16} />
                10s
              </button>
              <button
                onClick={() => addTime(60)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Plus size={16} />
                1min
              </button>
            </div>
          )}
        </div>
  
      </div>
    )
  }