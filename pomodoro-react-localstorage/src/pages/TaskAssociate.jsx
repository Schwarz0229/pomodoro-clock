import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getTasks } from '../store'

export default function TaskAssociate() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  const tasks = getTasks()
  const filtered = tasks.filter((t) => t.name.includes(search))

  const tagColors = { '工作': 'tag-red', '学习': 'tag-blue', '阅读': 'tag-green', '写作': 'tag-yellow', '思考': 'tag-purple', '创意': 'tag-pink' }

  return (
    <div className="page">
      <div className="flex-between mb-24">
        <button className="btn-icon" onClick={() => navigate(-1)}>
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h1 className="text-xl font-bold">任务关联</h1>
        <div className="w-14"></div>
      </div>

      <input className="mb-16" placeholder="搜索任务..." value={search} onChange={(e) => setSearch(e.target.value)} />

      <div className="flex-between mb-12">
        <span className="text-sm text-muted">共 {filtered.length} 个任务</span>
        <button className="text-sm text-primary font-medium" onClick={() => navigate('/quick-record')}>+ 新建任务</button>
      </div>

      {filtered.map((t) => (
        <div
          key={t.id}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: 20, background: selected === t.id ? '#fef2f2' : 'white',
            borderRadius: 16, marginBottom: 14,
            boxShadow: '0 2px 8px rgba(0,0,0,0.04)', cursor: 'pointer',
          }}
          onClick={() => setSelected(t.id)}
        >
          <div style={{ flex: 1 }}>
            <div className="task-name">{t.name}</div>
            <div className="task-progress">
              进度 {t.completedPomodoros}/{t.pomodoroCount} 番茄
              {t.status === 'completed' && <span className="text-green-600"> ✓</span>}
            </div>
          </div>
          <div className="flex-center gap-8">
            <span className={`tag ${tagColors[t.tagName] || 'tag-gray'}`}>{t.tagName || '未分类'}</span>
            <button
              style={{
                padding: '10px 20px', borderRadius: 12, fontSize: 14, fontWeight: 500,
                border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                background: selected === t.id ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' : '#f3f4f6',
                color: selected === t.id ? 'white' : '#6b7280',
              }}
            >
              {selected === t.id ? '已关联' : '关联'}
            </button>
          </div>
        </div>
      ))}

      <button className="btn-primary w-full mt-24" onClick={() => navigate('/')}>开始专注</button>
    </div>
  )
}
