import React from 'react'
import { Play, Square, RefreshCcw } from 'lucide-react'
import { useTimer } from '../hooks/useTimer'
import { cn } from '../utils/cn'

export const HorizontalTimer = ({ id, title, initialMinutes, icon, isOtherTimerActive, onTimerStart, onTimerEnd }) => {
    const { timeLeft, isActive, isFinished, startTimer, stopTimer, resetTimer, getProgressPercentage, formatTime } = useTimer(initialMinutes, onTimerEnd, onTimerStart, isOtherTimerActive, id)

    const handleClick = () => {
      if (isFinished) {
        resetTimer()
      } else {
        !isActive ? startTimer() : stopTimer()
      }
    }

    const iconButton = isFinished ? <RefreshCcw className='!size-4 md:!size-5' /> : !isActive ? <Play className='!size-4 md:!size-5' /> : <Square className='!size-4 md:!size-5' />

    return (
      <div className={cn('bg-white rounded-xl shadow-xl p-4 flex flex-row flex-wrap gap-4 items-center justify-between text-center transition-all duration-300', isFinished ? 'border-green-400 bg-green-50' : isActive ? 'border-blue-400' : 'border-gray-200')}>
        {/* Icono y título */}
        <div className="flex flex-row gap-2 items-center justify-center">
          <div className={cn('inline-flex items-center justify-center size-12 rounded-full', isFinished ? 'bg-green-100 text-green-600' : isActive ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500')}>
            {icon}
          </div>
          <h3 className="text-sm md:text-lg font-bold text-gray-800">{title}</h3>
        </div>
  
        {/* Botones */}
        <div className="flex flex-row gap-2 items-center justify-center w-full md:w-auto">
          {/* Círculo de progreso */}
        <div className="relative inline-block flex flex-row gap-2 items-center justify-center">
          <svg width="60" height="60" className="transform -rotate-90">
            <circle
              cx="30"
              cy="30"
              r="25"
              stroke="#e5e7eb"
              strokeWidth="6"
              fill="transparent"
            />
            <circle
              cx="30"
              cy="30"
              r="25"
              stroke={isFinished ? '#10b981' : isActive ? '#3b82f6' : '#e5e7eb'}
              strokeWidth="6"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 25}
              strokeDashoffset={2 * Math.PI * 25 - (getProgressPercentage() / 100) * 2 * Math.PI * 25}
              strokeLinecap="round"
              className="transition-all duration-300 ease-in-out"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className={cn('text-xs font-bold', isFinished ? 'text-green-600' : isActive ? 'text-blue-600' : 'text-gray-700')}>
                {formatTime(timeLeft)}
              </div>
            </div>
          </div>
        </div>
          {/* Botón principal */}
            <button
              onClick={handleClick}
              className={cn('!size-12 p-[14px] md:p-0 md:size-14 text-white font-bold rounded-xl shadow-lg transform transition-all duration-200 flex items-center justify-center', isFinished ? 'bg-green-400 hover:bg-green-500 hover:scale-105' : isActive ? 'bg-red-400 hover:bg-red-500 hover:scale-105' : 'bg-blue-400 hover:bg-blue-500 hover:scale-105')}>
              {iconButton}
            </button>  
        </div>
  
      </div>
    )
  }