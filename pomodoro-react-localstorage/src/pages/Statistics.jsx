import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getTodayRecords, getThisWeekRecords, getThisMonthRecords, getGoals } from '../store'

export default function Statistics() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState('today')
  const [records, setRecords] = useState([])
  const [goals, setGoals] = useState({ daily: 8 })
  const [estimate, setEstimate] = useState({ task: '', count: '' })
  const [result, setResult] = useState(null)

  useEffect(() => {
    let data
    if (filter === 'today') data = getTodayRecords()
    else if (filter === 'week') data = getThisWeekRecords()
    else if (filter === 'month') data = getThisMonthRecords()
    setRecords(data)
    setGoals(getGoals())
  }, [filter])

  const totalMinutes = records.reduce((s, r) => s + r.duration, 0)
  const hours = Math.floor(totalMinutes / 60)
  const mins = totalMinutes % 60
  const focusTimeStr = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
  const avgFocus = records.length > 0 ? Math.round(totalMinutes / records.length) : 0

  // 柱状图：近7天每天番茄数
  const dayNames = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
  const last7Days = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const ds = d.toISOString().slice(0, 10)
    const count = getTodayRecords().filter((r) => r.createdAt.startsWith(ds)).length
    // 这里简单用 records 中的当天数据
    const todayRecords = records.filter((r) => r.createdAt.startsWith(ds))
    last7Days.push({ date: ds.slice(5), count: todayRecords.length })
  }
  const maxCount = Math.max(...last7Days.map((d) => d.count), 1)

  // 标签分布
  const tagMap = {}
  records.forEach((r) => {
    tagMap[r.tagName] = (tagMap[r.tagName] || 0) + 1
  })
  const tagColors = { '工作': '#ef4444', '学习': '#3b82f6', '阅读': '#22c55e', '写作': '#f59e0b', '思考': '#7c3aed', '创意': '#ec4899' }

  const handleCalc = () => {
    const n = parseInt(estimate.count) || 0
    const minsTotal = n * 25
    const h = Math.floor(minsTotal / 60)
    const m = minsTotal % 60
    setResult(h > 0 ? `${h}小时${m > 0 ? m + '分钟' : ''}` : `${m}分钟`)
  }

  return (
    <div className="page">
      <div className="flex-between mb-24">
        <button className="btn-icon" onClick={() => navigate('/')}>
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h1 className="text-xl font-bold">统计分析</h1>
        <button className="btn-secondary" onClick={() => navigate('/report')}>生成报告</button>
      </div>

      <div className="tab-filter">
        {['today', 'week', 'month'].map((f) => (
          <button
            key={f}
            className={`tab-filter-item${filter === f ? ' active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {{ today: '今日', week: '本周', month: '本月' }[f]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2" style={{ gap: 12, marginTop: 20 }}>
        <StatCard icon="fa-clock" iconBg="bg-primary/10" iconColor="text-primary" value={focusTimeStr} label="专注时长" />
        <StatCard icon="fa-solid fa-tomato" iconBg="bg-green-50" iconColor="text-green-600" value={String(records.length)} label="完成番茄" />
        <StatCard icon="fa-solid fa-timer" iconBg="bg-blue-50" iconColor="text-blue-600" value={`${avgFocus}m`} label="平均专注" />
        <StatCard icon="fa-solid fa-bullseye" iconBg="bg-orange-50" iconColor="text-orange-600" value={`${records.length}/${goals.daily}`} label="目标完成" />
      </div>

      <div className="chart-container">
        <div className="flex-between mb-8">
          <div className="chart-title">每日专注番茄数</div>
          <span className="text-xs text-muted">近7天</span>
        </div>
        <div className="line-chart">
          {last7Days.map((d, i) => (
            <div key={i} className="line-bar" style={{ height: `${Math.max((d.count / maxCount) * 100, 6)}%` }}></div>
          ))}
        </div>
        <div className="flex justify-between mt-8 text-xs text-muted">
          {dayNames.map((n) => <span key={n}>{n}</span>)}
        </div>
      </div>

      {Object.keys(tagMap).length > 0 && (
        <div className="chart-container">
          <div className="chart-title">任务标签分布</div>
          <div className="pie-legend">
            {Object.entries(tagMap).map(([name, count]) => (
              <div key={name} className="pie-legend-item">
                <div className="pie-color" style={{ background: tagColors[name] || '#6b7280' }}></div>
                <span>{name} {Math.round(count / records.length * 100)}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card mt-16">
        <div className="font-semibold mb-16">效率预估</div>
        <input className="mb-12" placeholder="任务名称" value={estimate.task} onChange={(e) => setEstimate({ ...estimate, task: e.target.value })} />
        <div className="flex items-center gap-12 mb-16">
          <input type="number" placeholder="预估番茄数" style={{ flex: 1 }} value={estimate.count} onChange={(e) => setEstimate({ ...estimate, count: e.target.value })} />
          <span className="text-muted">个番茄</span>
        </div>
        <button className="btn-primary w-full" onClick={handleCalc}>计算预估时长</button>
        {result && (
          <div className="text-center mt-12" style={{ padding: 16, background: '#eff6ff', borderRadius: 12 }}>
            <div className="text-sm text-muted">预估完成时长</div>
            <div className="text-3xl font-bold text-primary mt-2">{result}</div>
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({ icon, iconBg, iconColor, value, label }) {
  return (
    <div className="stat-card">
      <div className={`w-12 h-12 mx-auto rounded-xl ${iconBg} flex-center mb-6`}>
        <i className={`${icon} ${iconColor} text-xl`}></i>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}
