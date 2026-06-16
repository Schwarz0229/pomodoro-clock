import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function TaskAssociate() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  const tasks = [
    { id: 1, name: '完成项目报告', tag: '工作', tagCls: 'tag-red', progress: '3/5' },
    { id: 2, name: '学习React框架', tag: '学习', tagCls: 'tag-blue', progress: '2/4' },
    { id: 3, name: '阅读用户反馈', tag: '阅读', tagCls: 'tag-green', progress: '1/2' },
    { id: 4, name: '编写周报', tag: '工作', tagCls: 'tag-red', progress: '0/3' },
  ]

  const filtered = tasks.filter((t) => t.name.includes(search))

  return (
    <div className="page">
      <div className="flex-between mb-24">
        <button className="btn-icon" onClick={() => navigate(-1)}>
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h1 className="text-xl font-bold">任务关联</h1>
        <div className="w-14"></div>
      </div>

      <input
        className="mb-16"
        placeholder="搜索任务..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="flex-between mb-12">
        <span className="text-sm text-muted">选择关联 {filtered.length} 个任务</span>
        <button className="text-sm text-primary font-medium">+ 新建任务</button>
      </div>

      {filtered.map((t) => (
        <div
          key={t.id}
          className="task-item"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 20,
            background: selected === t.id ? '#fef2f2' : 'white',
            borderRadius: 16,
            marginBottom: 14,
            boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            cursor: 'pointer',
          }}
          onClick={() => setSelected(t.id)}
        >
          <div className="task-info" style={{ flex: 1 }}>
            <div className="task-name">{t.name}</div>
            <div className="task-progress">进度 {t.progress} 番茄</div>
          </div>
          <div className="flex-center gap-8">
            <span className={`tag ${t.tagCls}`}>{t.tag}</span>
            <button
              className={`task-button ${selected === t.id ? 'primary' : 'secondary'}`}
              style={{
                padding: '10px 20px',
                borderRadius: 12,
                fontSize: 14,
                fontWeight: 500,
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'inherit',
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
