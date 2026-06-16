import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Report() {
  const navigate = useNavigate()
  const [period, setPeriod] = useState('week')

  const periods = [
    { key: 'day', label: '日报' },
    { key: 'week', label: '周报' },
    { key: 'month', label: '月报' },
  ]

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
        {periods.map((p) => (
          <button
            key={p.key}
            className={`tab-filter-item${period === p.key ? ' active' : ''}`}
            onClick={() => setPeriod(p.key)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="card mb-16">
        <h2 className="section-title">本周概览</h2>
        <div className="grid grid-cols-2 gap-12">
          <div className="stat-card">
            <div className="stat-value">12h 30m</div>
            <div className="stat-label">总专注时长</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">30</div>
            <div className="stat-label">完成番茄</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">87%</div>
            <div className="stat-label">完成率</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">7天</div>
            <div className="stat-label">连续专注</div>
          </div>
        </div>
      </div>

      <div className="card mb-16">
        <h2 className="section-title">任务完成情况</h2>
        <div className="space-y-12">
          <TaskRow name="完成项目报告" done={3} total={5} tag="工作" tagCls="tag-red" />
          <TaskRow name="学习React框架" done={2} total={4} tag="学习" tagCls="tag-blue" />
          <TaskRow name="阅读技术文档" done={1} total={2} tag="阅读" tagCls="tag-green" />
        </div>
      </div>

      <div className="card mb-16">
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

function TaskRow({ name, done, total, tag, tagCls }) {
  return (
    <div>
      <div className="flex-between mb-4">
        <div className="flex-center gap-8">
          <span className="font-medium">{name}</span>
          <span className={`tag ${tagCls}`}>{tag}</span>
        </div>
        <span className="text-sm text-primary font-medium">{done}/{total}</span>
      </div>
      <div className="progress-bar-bg" style={{ height: 8 }}>
        <div className="progress-bar-fill" style={{ width: `${(done / total) * 100}%` }}></div>
      </div>
    </div>
  )
}
