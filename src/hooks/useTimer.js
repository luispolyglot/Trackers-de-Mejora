/* eslint-disable react-hooks/exhaustive-deps */
import  { useState, useEffect, useRef } from 'react'
export const useTimer = (initialMinutes, onTimerEnd, onTimerStart, isOtherTimerActive, id) => {
    const [timeLeft, setTimeLeft] = useState(initialMinutes * 60) // en segundos
    const [isActive, setIsActive] = useState(false)
    const [isFinished, setIsFinished] = useState(false)
    const intervalRef = useRef(null)
  
    // Función para crear sonido de cronómetro realista
    const playTimerSound = () => {
      try {
        const audioContext = new (window.AudioContext || window.AudioContext)()
        const playBeep = (frequency, duration, delay = 0) => {
          setTimeout(() => {
            const oscillator = audioContext.createOscillator()
            const gainNode = audioContext.createGain()
            
            oscillator.connect(gainNode)
            gainNode.connect(audioContext.destination)
            
            oscillator.frequency.value = frequency
            oscillator.type = 'square'
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration)
            
            oscillator.start(audioContext.currentTime)
            oscillator.stop(audioContext.currentTime + duration)
          }, delay)
        }
  
        // Secuencia de beeps: pi pi pi... pausa... pipipi
        playBeep(800, 0.1, 0)     // pi
        playBeep(800, 0.1, 150)   // pi  
        playBeep(800, 0.1, 300)   // pi
        playBeep(1200, 0.1, 600)  // pi (más agudo)
        playBeep(1200, 0.1, 700)  // pi
        playBeep(1200, 0.1, 800)  // pi
        playBeep(1200, 0.1, 900)  // pi
        playBeep(1200, 0.3, 1000) // piiiii (largo final)
      } catch (error) {
        console.log('AudioContext not supported:', error)
      }
    }
  
    useEffect(() => {
      if (isActive && timeLeft > 0) {
        intervalRef.current = setInterval(() => {
          setTimeLeft((time) => {
            if (time <= 1) {
              setIsActive(false)
              setIsFinished(true)
              onTimerEnd(id) // Notificar que el timer terminó
              // Reproducir sonido de cronómetro realista
              playTimerSound()
              return 0
            }
            return time - 1
          })
        }, 1000)
      } else {
        clearInterval(intervalRef.current)
      }
  
      return () => clearInterval(intervalRef.current)
    }, [isActive, timeLeft])
  
    const formatTime = (seconds) => {
      const mins = Math.floor(seconds / 60)
      const secs = seconds % 60
      return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
  
    const startTimer = () => {
      if (!isFinished && timeLeft > 0 && !isOtherTimerActive) {
        setIsActive(true)
        onTimerStart(id) // Notificar que este timer se inició
      }
    }
  
    const stopTimer = () => {
      setIsActive(false)
      setTimeLeft(initialMinutes * 60)
      onTimerEnd(id) // Liberar el slot activo
    }

    const resetTimer = () => {
      setIsActive(false)
      setIsFinished(false)
      setTimeLeft(initialMinutes * 60)
    }
  
    const addTime = (seconds) => {
      if (isActive || isFinished) {
        setTimeLeft(prev => prev + seconds)
        if (isFinished) {
          setIsFinished(false)
          setIsActive(true)
        }
      }
    }
  
    const getProgressPercentage = () => {
      const totalTime = initialMinutes * 60
      return ((totalTime - timeLeft) / totalTime) * 100
    }

    return {
        timeLeft,
        isActive,
        isFinished,
        intervalRef,
        formatTime,
        startTimer,
        stopTimer,
        addTime,
        getProgressPercentage,
        resetTimer
    }
}