import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function TagManagement() {
  const navigate = useNavigate()

  const initialTags = [
    { id: 1, name: '工作', color: '#ef4444', cls: 'tag-red' },
    { id: 2, name: '学习', color: '#3b82f6', cls: 'tag-blue' },
    { id: 3, name: '阅读', color: '#22c55e', cls: 'tag-green' },
    { id: 4, name: '写作', color: '#f59e0b', cls: 'tag-yellow' },
    { id: 5, name: '思考', color: '#7c3aed', cls: 'tag-purple' },
    { id: 6, name: '创意', color: '#ec4899', cls: 'tag-pink' },
  ]

  const [tags, setTags] = useState(initialTags)
  const [newName, setNewName] = useState('')
  const [newColor, setNewColor] = useState('#ef4444')
  const [editingId, setEditingId] = useState(null)
  const [editName, setEditName] = useState('')

  const COLORS = ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#7c3aed', '#ec4899', '#6b7280']

  const addTag = () => {
    if (!newName.trim()) return
    setTags([...tags, { id: Date.now(), name: newName.trim(), color: newColor, cls: '' }])
    setNewName('')
  }

  const deleteTag = (id) => {
    setTags(tags.filter((t) => t.id !== id))
  }

  const startEdit = (tag) => {
    setEditingId(tag.id)
    setEditName(tag.name)
    setNewColor(tag.color)
  }

  const saveEdit = (id) => {
    setTags(tags.map((t) => t.id === id ? { ...t, name: editName, color: newColor } : t))
    setEditingId(null)
  }

  return (
    <div className="page">
      <div className="flex-between mb-24">
        <button className="btn-icon" onClick={() => navigate('/')}>
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h1 className="text-xl font-bold">标签管理</h1>
        <div className="w-14"></div>
      </div>

      <div className="flex flex-wrap gap-10 mb-20">
        {tags.map((t) => (
          <div key={t.id} style={{ position: 'relative' }}>
            {editingId === t.id ? (
              <div className="flex-center gap-8" style={{ background: '#f9fafb', padding: '8px 12px', borderRadius: 24 }}>
                <input
                  style={{ width: 80, padding: '4px 8px', fontSize: 13 }}
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
                <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => saveEdit(t.id)}>保存</button>
              </div>
            ) : (
              <button
                className={`tag ${t.cls}`}
                style={{ background: t.color + '20', color: t.color }}
                onDoubleClick={() => startEdit(t)}
              >
                {t.name}
                <i
                  className="fa-solid fa-xmark text-muted"
                  style={{ marginLeft: 4, fontSize: 10 }}
                  onClick={(e) => { e.stopPropagation(); deleteTag(t.id) }}
                ></i>
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="card">
        <h2 className="section-title">新增标签</h2>
        <input
          className="mb-12"
          placeholder="标签名称"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <div className="color-picker mb-16">
          {COLORS.map((c) => (
            <button
              key={c}
              className={`color-option${newColor === c ? ' selected' : ''}`}
              style={{ background: c }}
              onClick={() => setNewColor(c)}
            ></button>
          ))}
        </div>
        <button className="btn-primary w-full" onClick={addTag}>创建标签</button>
      </div>
    </div>
  )
}
