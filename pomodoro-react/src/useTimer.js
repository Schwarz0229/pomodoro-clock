import { useState, useEffect, useRef, useCallback } from 'react'

const DURATIONS = {
  work: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
}

const CYCLE = 691.15 // 2 * PI * 110 (circle circumference)

export function useTimer() {
  const [mode, setMode] = useState('work')
  const [timeLeft, setTimeLeft] = useState(DURATIONS.work)
  const [isRunning, setIsRunning] = useState(false)
  const [sessionCount, setSessionCount] = useState(3)
  const timerRef = useRef(null)

  const totalDuration = DURATIONS[mode]

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => t - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      setIsRunning(false)
      if (mode === 'work') {
        setSessionCount((s) => s + 1)
      }
    }
    return () => clearInterval(timerRef.current)
  }, [isRunning, timeLeft, mode])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`

  const progress = 1 - timeLeft / totalDuration
  const strokeDashoffset = CYCLE * (1 - progress)

  const start = useCallback(() => setIsRunning(true), [])
  const pause = useCallback(() => setIsRunning(false), [])

  const reset = useCallback(() => {
    setIsRunning(false)
    setTimeLeft(DURATIONS[mode])
  }, [mode])

  const switchMode = useCallback((newMode) => {
    setIsRunning(false)
    setMode(newMode)
    setTimeLeft(DURATIONS[newMode])
  }, [])

  const modeNames = { work: '工作中', shortBreak: '短休息', longBreak: '长休息' }
  const statusText = isRunning ? modeNames[mode] : '已暂停'

  return {
    mode,
    timeLeft,
    isRunning,
    display,
    statusText,
    progress,
    strokeDashoffset,
    sessionCount,
    totalDuration,
    start,
    pause,
    reset,
    switchMode,
    CYCLE,
  }
}
