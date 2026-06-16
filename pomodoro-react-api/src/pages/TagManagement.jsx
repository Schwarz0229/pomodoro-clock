import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getTags, addTag, updateTag, deleteTag } from '../api'

const COLORS = ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#7c3aed', '#ec4899', '#6b7280']

export default function TagManagement() {
  const navigate = useNavigate()
  const [tags, setTags] = useState([])
  const [newName, setNewName] = useState('')
  const [newColor, setNewColor] = useState('#ef4444')
  const [editingId, setEditingId] = useState(null)
  const [editName, setEditName] = useState('')

  useEffect(() => { getTags().then(setTags) }, [])

  const handleAdd = async () => {
    if (!newName.trim()) return
    await addTag({ name: newName.trim(), color: newColor })
    setTags(await getTags())
    setNewName('')
  }

  const handleDelete = async (id) => {
    await deleteTag(id)
    setTags(await getTags())
  }

  const handleEdit = (tag) => {
    setEditingId(tag.id)
    setEditName(tag.name)
    setNewColor(tag.color)
  }

  const handleSaveEdit = async (id) => {
    await updateTag(id, { name: editName, color: newColor })
    setTags(await getTags())
    setEditingId(null)
  }

  return (
    <div className="page">
      <div className="flex-between mb-24">
        <button className="btn-icon" onClick={() => navigate('/')}><i className="fa-solid fa-arrow-left"></i></button>
        <h1 className="text-xl font-bold">标签管理</h1>
        <div className="w-14"></div>
      </div>

      <div className="flex flex-wrap gap-10 mb-20">
        {tags.map((t) => (
          <div key={t.id} style={{ position: 'relative' }}>
            {editingId === t.id ? (
              <div className="flex-center gap-8" style={{ background: '#f9fafb', padding: '8px 12px', borderRadius: 24 }}>
                <input style={{ width: 80, padding: '4px 8px', fontSize: 13 }} value={editName} onChange={(e) => setEditName(e.target.value)} />
                <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => handleSaveEdit(t.id)}>保存</button>
              </div>
            ) : (
              <span className="tag" style={{ background: t.color + '20', color: t.color }} onDoubleClick={() => handleEdit(t)}>
                {t.name}
                <i className="fa-solid fa-xmark text-muted" style={{ marginLeft: 4, fontSize: 10, cursor: 'pointer' }} onClick={() => handleDelete(t.id)}></i>
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="card">
        <h2 className="section-title">新增标签</h2>
        <input className="mb-12" placeholder="标签名称" value={newName} onChange={(e) => setNewName(e.target.value)} />
        <div className="color-picker mb-16">
          {COLORS.map((c) => (
            <button key={c} className={`color-option${newColor === c ? ' selected' : ''}`} style={{ background: c }} onClick={() => setNewColor(c)}></button>
          ))}
        </div>
        <button className="btn-primary w-full" onClick={handleAdd}>创建标签</button>
      </div>
    </div>
  )
}
