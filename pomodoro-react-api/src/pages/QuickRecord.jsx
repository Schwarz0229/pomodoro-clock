import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { addRecord } from '../api'

const TAGS = [
  { key: 'work', name: '工作', cls: 'tag-red' },
  { key: 'study', name: '学习', cls: 'tag-blue' },
  { key: 'reading', name: '阅读', cls: 'tag-green' },
  { key: 'writing', name: '写作', cls: 'tag-yellow' },
  { key: 'think', name: '思考', cls: 'tag-purple' },
  { key: 'creative', name: '创意', cls: 'tag-pink' },
]
const TAG_MAP = Object.fromEntries(TAGS.map((t) => [t.key, t.name]))

export default function QuickRecord() {
  const navigate = useNavigate()
  const [content, setContent] = useState('')
  const [selectedTag, setSelectedTag] = useState('work')
  const [saved, setSaved] = useState(false)
  const [duration, setDuration] = useState(25)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    setLoading(true)
    try {
      await addRecord({
        taskName: content.trim() || '未命名任务',
        tagName: TAG_MAP[selectedTag] || '工作',
        duration,
        note: content,
      })
      setSaved(true)
      setContent('')
      setTimeout(() => { setSaved(false); navigate('/') }, 800)
    } catch {
      // ignore
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <div className="flex-between mb-24">
        <button className="btn-icon" onClick={() => navigate(-1)}><i className="fa-solid fa-arrow-left"></i></button>
        <h1 className="text-xl font-bold">快速记录</h1>
        <button className="btn-secondary" onClick={handleSubmit} disabled={loading}>{loading ? '保存中...' : '保存'}</button>
      </div>

      <div className="card">
        <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="记录本次专注完成的内容..." />
      </div>

      <div className="mt-20">
        <div className="flex-between mb-16">
          <span className="text-base font-semibold">标签</span>
          <button className="text-sm text-primary font-medium" onClick={() => navigate('/tag-management')}>+ 新增标签</button>
        </div>
        <div className="flex gap-10 flex-wrap">
          {TAGS.map((t) => (
            <button key={t.key} className={`tag ${t.cls}${selectedTag === t.key ? ' active' : ''}`} onClick={() => setSelectedTag(t.key)}>{t.name}</button>
          ))}
        </div>
      </div>

      <div className="card mt-20">
        <div className="flex-between">
          <div className="flex-center gap-12">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex-center"><i className="fa-solid fa-clock text-primary"></i></div>
            <div><div className="text-sm text-muted">专注时长</div><div className="text-lg font-semibold">{duration} 分钟</div></div>
          </div>
          <div className="text-right"><div className="text-sm text-muted">番茄数</div><div className="text-lg font-semibold">{Math.round(duration / 25)}</div></div>
        </div>
      </div>

      <div className="flex gap-16 mt-32">
        <button className="flex-1 btn-secondary" onClick={() => navigate('/')}>取消</button>
        <button className="flex-1 btn-primary" onClick={handleSubmit} disabled={loading}>{loading ? '提交中...' : '提交'}</button>
      </div>

      {saved && <div className="toast">保存成功!</div>}
    </div>
  )
}
