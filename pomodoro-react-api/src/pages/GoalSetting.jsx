import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getGoals, updateGoals, getTodayRecords } from '../api'

export default function GoalSetting() {
  const navigate = useNavigate()
  const [dayGoal, setDayGoal] = useState(8)
  const [weekGoal, setWeekGoal] = useState(40)
  const [todayCount, setTodayCount] = useState(0)
  const [weekCount, setWeekCount] = useState(0)

  useEffect(() => {
    getGoals().then((g) => { setDayGoal(g.daily); setWeekGoal(g.weekly) }).catch(() => {})
    getTodayRecords().then((r) => setTodayCount(r.length)).catch(() => {})
    getGoals().then(() => setWeekCount(todayCount)).catch(() => {})
  }, [])

  const handleSave = () => {
    updateGoals({ daily: dayGoal, weekly: weekGoal })
  }

  return (
    <div className="page">
      <div className="flex-between mb-24">
        <button className="btn-icon" onClick={() => navigate('/')}><i className="fa-solid fa-arrow-left"></i></button>
        <h1 className="text-xl font-bold">目标设置</h1>
        <div className="w-14"></div>
      </div>

      <div className="card mb-16">
        <h2 className="section-title">今日目标</h2>
        <div className="flex-between mb-8"><span className="text-secondary">每日番茄数</span><span className="font-bold text-primary">{dayGoal} 个</span></div>
        <input type="range" className="slider" min="1" max="20" value={dayGoal} onChange={(e) => setDayGoal(parseInt(e.target.value))} />
        <div className="flex-between text-xs text-muted mt-4"><span>1</span><span>20</span></div>
        <div className="mt-8">
          <div className="text-sm text-muted mb-4">今日进度</div>
          <div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: `${Math.min((todayCount / dayGoal) * 100, 100)}%` }}></div></div>
          <div className="text-sm text-muted mt-4 text-right">{todayCount}/{dayGoal}</div>
        </div>
      </div>

      <div className="card mb-16">
        <h2 className="section-title">本周目标</h2>
        <div className="flex-between mb-8"><span className="text-secondary">每周番茄数</span><span className="font-bold text-primary">{weekGoal} 个</span></div>
        <input type="range" className="slider" min="5" max="100" value={weekGoal} onChange={(e) => setWeekGoal(parseInt(e.target.value))} />
        <div className="flex-between text-xs text-muted mt-4"><span>5</span><span>100</span></div>
        <div className="mt-8">
          <div className="text-sm text-muted mb-4">本周进度</div>
          <div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: `${Math.min((todayCount / weekGoal) * 100, 100)}%` }}></div></div>
          <div className="text-sm text-muted mt-4 text-right">{todayCount}/{weekGoal}</div>
        </div>
      </div>

      <button className="btn-primary w-full" onClick={handleSave}>保存目标</button>
    </div>
  )
}
