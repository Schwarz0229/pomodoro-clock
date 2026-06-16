import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getRecords, getStreakDays } from '../api'

export default function Timeline() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState('all')
  const [records, setRecords] = useState([])

  const loadData = async () => {
    let data = await getRecords()
    if (filter === 'today') {
      const today = new Date().toISOString().slice(0, 10)
      data = data.filter((r) => r.created_at?.startsWith(today))
    } else if (filter === 'week') {
      const now = new Date()
      const day = now.getDay()
      const monday = new Date(now)
      monday.setDate(now.getDate() - (day === 0 ? 6 : day - 1))
      data = data.filter((r) => r.created_at?.slice(0, 10) >= monday.toISOString().slice(0, 10))
    }
    setRecords(data)
  }

  useEffect(() => { loadData() }, [filter])

  const tagColors = { '工作': 'tag-red', '学习': 'tag-blue', '阅读': 'tag-green', '写作': 'tag-yellow', '思考': 'tag-purple', '创意': 'tag-pink' }

  return (
    <div className="page">
      <div className="flex-between mb-24">
        <button className="btn-icon" onClick={() => navigate('/')}><i className="fa-solid fa-arrow-left"></i></button>
        <h1 className="text-xl font-bold">时间线</h1>
        <div className="w-14"></div>
      </div>

      <div className="tab-filter mb-20">
        {['all', 'today', 'week'].map((f) => (
          <button key={f} className={`tab-filter-item${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>
            {{ all: '全部', today: '今日', week: '本周' }[f]}
          </button>
        ))}
      </div>

      {records.length === 0 ? (
        <div className="text-center text-muted text-sm" style={{ padding: 40 }}>暂无记录</div>
      ) : (
        records.map((r, i) => (
          <div key={r.id} className="timeline-item">
            <div>
              <div className="timeline-dot"></div>
              {i < records.length - 1 && <div style={{ width: 2, height: 40, background: '#e5e7eb', marginLeft: 6 }}></div>}
            </div>
            <div className="timeline-content">
              <div className="text-xs text-muted mb-4">{r.created_at?.slice(5, 16).replace('T', ' ')}</div>
              <div className="font-semibold">{r.task_name}</div>
              <div className="flex-between mt-4">
                <span className="text-sm text-muted">{r.duration}分钟</span>
                <span className={`tag ${tagColors[r.tag_name] || 'tag-gray'}`}>{r.tag_name}</span>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  )
}
