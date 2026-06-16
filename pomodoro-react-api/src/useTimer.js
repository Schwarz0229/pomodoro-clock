import { useState, useEffect, useRef, useCallback } from 'react'
import { addRecord, getTodayRecords, getSettings } from './api'

const CYCLE = 691.15
const DEFAULTS = { focusTime: 25, shortBreak: 5, longBreak: 15 }

export function useTimer() {
  const [mode, setMode] = useState('work')
  const [timeLeft, setTimeLeft] = useState(DEFAULTS.focusTime * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [activeTaskId, setActiveTaskId] = useState('')
  const [activeTaskName, setActiveTaskName] = useState('未关联任务')
  const [settings, setSettings] = useState(DEFAULTS)
  const [todayRecords, setTodayRecords] = useState([])
  const timerRef = useRef(null)

  useEffect(() => {
    getSettings().then(setSettings).catch(() => {})
    refreshRecords()
  }, [])

  const refreshRecords = () => {
    getTodayRecords().then(setTodayRecords).catch(() => {})
  }

  const durations = {
    work: settings.focusTime * 60,
    shortBreak: settings.shortBreak * 60,
    longBreak: settings.longBreak * 60,
  }

  const totalDuration = durations[mode]
  const sessionCount = todayRecords.length

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => t - 1)
      }, 1000)
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false)
      if (mode === 'work') {
        addRecord({
          taskId: activeTaskId,
          taskName: activeTaskName,
          tagName: '工作',
          duration: Math.round(durations.work / 60),
          startTime: new Date(Date.now() - durations.work * 1000).toISOString(),
          endTime: new Date().toISOString(),
        }).then(refreshRecords).catch((e) => {
          console.error('记录保存失败:', e.message)
          refreshRecords()
        })
      }
    }
    return () => clearInterval(timerRef.current)
  }, [isRunning, timeLeft])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`

  const progress = 1 - timeLeft / totalDuration
  const strokeDashoffset = CYCLE * (1 - progress)

  const start = useCallback(() => setIsRunning(true), [])
  const pause = useCallback(() => setIsRunning(false), [])

  const reset = useCallback(() => {
    setIsRunning(false)
    setTimeLeft(durations[mode])
  }, [mode, settings])

  const switchMode = useCallback((newMode) => {
    setIsRunning(false)
    setMode(newMode)
    setTimeLeft(durations[newMode])
  }, [settings])

  const setActiveTask = useCallback((id, name) => {
    setActiveTaskId(id)
    setActiveTaskName(name)
  }, [])

  const modeNames = { work: '工作中', shortBreak: '短休息', longBreak: '长休息' }
  const statusText = isRunning ? modeNames[mode] : '已暂停'

  return {
    mode, timeLeft, isRunning, display, statusText, progress,
    strokeDashoffset, sessionCount, totalDuration, activeTaskId,
    activeTaskName, start, pause, reset, switchMode, setActiveTask,
    refreshRecords, CYCLE,
  }
}

// 默认设置（页面加载时用）
export function getSettingsSync() {
  return DEFAULTS
}
