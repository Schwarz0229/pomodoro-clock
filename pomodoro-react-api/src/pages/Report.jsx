import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getRecords, getGoals, getTodayRecords, getThisWeekRecords } from '../api'

export default function Report() {
  const navigate = useNavigate()
  const [period, setPeriod] = useState('week')
  const [stats, setStats] = useState({ totalMinutes: 0, totalPomodoros: 0, completionRate: 0, streakDays: 0 })
  const [goals, setGoals] = useState({ daily: 8, weekly: 40 })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => { loadData() }, [period])

  const loadData = async () => {
    setError('')
    setLoading(true)
    try {
      let data = []
      if (period === 'day') data = await getTodayRecords()
      else if (period === 'week') data = await getThisWeekRecords()
      else data = await getRecords()

      const totalMinutes = data.reduce((s, r) => s + r.duration, 0)
      setStats({
        totalMinutes,
        totalPomodoros: data.length,
        completionRate: data.length > 0 ? Math.round(data.length / (data.length + 2) * 100) : 0,
        streakDays: new Set(data.map((r) => r.created_at?.slice(0, 10))).size,
      })
      getGoals().then(setGoals).catch(() => {})
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const hours = Math.floor(stats.totalMinutes / 60)
  const mins = stats.totalMinutes % 60

  return (
    <div className="page">
      <div className="flex-between mb-24">
        <button className="btn-icon" onClick={() => navigate('/')}><i className="fa-solid fa-arrow-left"></i></button>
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

      {error && (
        <div style={{ background: '#fef2f2', color: '#dc2626', padding: 12, borderRadius: 12, marginBottom: 16, fontSize: 14, textAlign: 'center' }}>
          {error}
        </div>
      )}

      {loading && (
        <div style={{ textAlign: 'center', padding: 20, color: '#9ca3af', fontSize: 14 }}>加载中...</div>
      )}

      {!loading && stats.totalPomodoros === 0 && !error && (
        <div className="card mb-16" style={{ textAlign: 'center', padding: 40 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🍅</div>
          <div style={{ fontSize: 16, fontWeight: 600, color: '#374151', marginBottom: 8 }}>暂无数据</div>
          <div style={{ fontSize: 14, color: '#9ca3af' }}>
            {period === 'day' ? '今天还没有完成番茄，快去专注吧！' : 
             period === 'week' ? '本周还没有番茄记录' : '本月还没有番茄记录'}
          </div>
        </div>
      )}

      {stats.totalPomodoros > 0 && (<>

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
            <div className="flex-between mb-4"><span className="font-medium">每日目标</span><span className="text-sm">{stats.totalPomodoros}/{goals.daily} 番茄</span></div>
            <div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: `${Math.min((stats.totalPomodoros / goals.daily) * 100, 100)}%` }}></div></div>
          </div>
          <div>
            <div className="flex-between mb-4"><span className="font-medium">每周目标</span><span className="text-sm">{stats.totalPomodoros}/{goals.weekly} 番茄</span></div>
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
      </>)}
    </div>
  )
}
