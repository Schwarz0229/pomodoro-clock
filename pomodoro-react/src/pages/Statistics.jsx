import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Statistics() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState('today')
  const [estimate, setEstimate] = useState({ task: '', count: '' })
  const [result, setResult] = useState(null)

  const dayData = [40, 65, 30, 80, 55, 70, 100]
  const filters = ['今日', '本周', '本月']

  const handleCalc = () => {
    const n = parseInt(estimate.count) || 0
    const mins = n * 25
    const h = Math.floor(mins / 60)
    const m = mins % 60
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
        {filters.map((f) => (
          <button
            key={f}
            className={`tab-filter-item${filter === f ? ' active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2" style={{ gap: 12, marginTop: 20 }}>
        <StatCard icon="fa-clock" iconBg="bg-primary/10" iconColor="text-primary" value="1h 45m" label="专注时长" />
        <StatCard icon="fa-solid fa-tomato" iconBg="bg-green-50" iconColor="text-green-600" value="5" label="完成番茄" />
        <StatCard icon="fa-solid fa-timer" iconBg="bg-blue-50" iconColor="text-blue-600" value="25m" label="平均专注" />
        <StatCard icon="fa-solid fa-triangle-exclamation" iconBg="bg-orange-50" iconColor="text-orange-600" value="2" label="打断次数" />
      </div>

      <div className="chart-container">
        <div className="flex-between mb-8">
          <div className="chart-title">每日专注时长</div>
          <span className="text-xs text-muted">近7天</span>
        </div>
        <div className="line-chart">
          {dayData.map((h, i) => (
            <div key={i} className="line-bar" style={{ height: `${h}%` }}></div>
          ))}
        </div>
        <div className="flex justify-between mt-8 text-xs text-muted">
          <span>周一</span><span>周二</span><span>周三</span><span>周四</span><span>周五</span><span>周六</span><span>周日</span>
        </div>
      </div>

      <div className="chart-container">
        <div className="flex-between mb-8">
          <div className="chart-title">任务标签分布</div>
        </div>
        <div className="flex-center">
          <div className="pie-chart"></div>
        </div>
        <div className="pie-legend">
          <div className="pie-legend-item"><div className="pie-color" style={{ background: '#ef4444' }}></div><span>工作 34%</span></div>
          <div className="pie-legend-item"><div className="pie-color" style={{ background: '#3b82f6' }}></div><span>学习 25%</span></div>
          <div className="pie-legend-item"><div className="pie-color" style={{ background: '#22c55e' }}></div><span>阅读 20%</span></div>
          <div className="pie-legend-item"><div className="pie-color" style={{ background: '#f59e0b' }}></div><span>其他 21%</span></div>
        </div>
      </div>

      <div className="card mt-16">
        <div className="font-semibold mb-16">效率预估</div>
        <input
          className="mb-12"
          placeholder="任务名称"
          value={estimate.task}
          onChange={(e) => setEstimate({ ...estimate, task: e.target.value })}
        />
        <div className="flex items-center gap-12 mb-16">
          <input
            type="number"
            placeholder="预估番茄数"
            style={{ flex: 1 }}
            value={estimate.count}
            onChange={(e) => setEstimate({ ...estimate, count: e.target.value })}
          />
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
