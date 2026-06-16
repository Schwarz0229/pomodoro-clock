import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getRecords, getGoals } from '../store'

export default function Report() {
  const navigate = useNavigate()
  const [period, setPeriod] = useState('week')
  const [stats, setStats] = useState({ totalMinutes: 0, totalPomodoros: 0, completionRate: 0, streakDays: 0 })

  useEffect(() => {
    const records = getRecords()
    const now = new Date()
    let filtered
    if (period === 'day') {
      const today = now.toISOString().slice(0, 10)
      filtered = records.filter((r) => r.createdAt.startsWith(today))
    } else if (period === 'week') {
      const day = now.getDay()
      const monday = new Date(now)
      monday.setDate(now.getDate() - (day === 0 ? 6 : day - 1))
      filtered = records.filter((r) => r.createdAt.slice(0, 10) >= monday.toISOString().slice(0, 10))
    } else {
      const start = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`
      filtered = records.filter((r) => r.createdAt.slice(0, 10) >= start)
    }
    const totalMinutes = filtered.reduce((s, r) => s + r.duration, 0)
    setStats({
      totalMinutes,
      totalPomodoros: filtered.length,
      completionRate: filtered.length > 0 ? Math.round(filtered.length / (filtered.length + 2) * 100) : 0,
      streakDays: new Set(filtered.map((r) => r.createdAt.slice(0, 10))).size,
    })
  }, [period])

  const goals = getGoals()
  const hours = Math.floor(stats.totalMinutes / 60)
  const mins = stats.totalMinutes % 60

  return (
    <div className="page">
      <div className="flex-between mb-24">
        <button className="btn-icon" onClick={() => navigate('/')}>
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h1 className="text-xl font-bold">报告</h1>
        <div className="w-14"></div>
      </div>

      <div className="tab-filter mb-20">
        {['day', 'week', 'month'].map((p) => (
          <button key={p} className={`tab-filter-item${period === p ? ' active' : ''}`} onClick={() => setPeriod(p)}>
            {{ day: '日报', week: '周报', month: '月报' }[p]}
          </button>
        ))}
      </div>

      <div className="card mb-16">
        <h2 className="section-title">{{ day: '今日', week: '本周', month: '本月' }[period]}概览</h2>
        <div className="grid grid-cols-2 gap-12">
          <div className="stat-card"><div className="stat-value">{hours}h {mins}m</div><div className="stat-label">总专注时长</div></div>
          <div className="stat-card"><div className="stat-value">{stats.totalPomodoros}</div><div className="stat-label">完成番茄</div></div>
          <div className="stat-card"><div className="stat-value">{stats.completionRate}%</div><div className="stat-label">完成率</div></div>
          <div className="stat-card"><div className="stat-value">{stats.streakDays}天</div><div className="stat-label">活跃天数</div></div>
        </div>
      </div>

      <div className="card mb-16">
        <h2 className="section-title">目标完成</h2>
        <div className="space-y-12">
          <div>
            <div className="flex-between mb-4">
              <span className="font-medium">每日目标</span>
              <span className="text-sm">{stats.totalPomodoros}/{goals.daily} 番茄</span>
            </div>
            <div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: `${Math.min((stats.totalPomodoros / goals.daily) * 100, 100)}%` }}></div></div>
          </div>
          <div>
            <div className="flex-between mb-4">
              <span className="font-medium">每周目标</span>
              <span className="text-sm">{stats.totalPomodoros}/{goals.weekly} 番茄</span>
            </div>
            <div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: `${Math.min((stats.totalPomodoros / goals.weekly) * 100, 100)}%` }}></div></div>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">导出报告</h2>
        <div className="flex gap-12">
          <button className="flex-1 btn-secondary"><i className="fa-solid fa-file-pdf"></i> PDF</button>
          <button className="flex-1 btn-secondary"><i className="fa-solid fa-image"></i> 图片</button>
          <button className="flex-1 btn-secondary"><i className="fa-solid fa-link"></i> 链接</button>
        </div>
      </div>
    </div>
  )
}
