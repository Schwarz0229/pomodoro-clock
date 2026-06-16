import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const THEMES = [
  { key: 'red', name: '番茄红', color: '#ef4444' },
  { key: 'blue', name: '海洋蓝', color: '#3b82f6' },
  { key: 'green', name: '森林绿', color: '#22c55e' },
  { key: 'purple', name: '星空紫', color: '#7c3aed' },
  { key: 'orange', name: '活力橙', color: '#f97316' },
  { key: 'pink', name: '樱花粉', color: '#ec4899' },
]

export default function Personalization() {
  const navigate = useNavigate()
  const [theme, setTheme] = useState('red')
  const [darkMode, setDarkMode] = useState(false)
  const [tickSound, setTickSound] = useState(true)
  const [volume, setVolume] = useState(70)

  return (
    <div className="page">
      <div className="flex-between mb-24">
        <button className="btn-icon" onClick={() => navigate('/')}>
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h1 className="text-xl font-bold">个性化</h1>
        <div className="w-14"></div>
      </div>

      <div className="card mb-16">
        <h2 className="section-title">主题颜色</h2>
        <div className="color-picker">
          {THEMES.map((t) => (
            <button
              key={t.key}
              className={`color-option${theme === t.key ? ' selected' : ''}`}
              style={{ background: t.color }}
              onClick={() => setTheme(t.key)}
              title={t.name}
            ></button>
          ))}
        </div>
      </div>

      <div className="card mb-16">
        <h2 className="section-title">外观</h2>
        <div className="setting-item">
          <div className="setting-item-left">
            <i className="fa-solid fa-moon"></i>
            <span className="font-medium">深色模式</span>
          </div>
          <button className={`switch${darkMode ? ' active' : ''}`} onClick={() => setDarkMode(!darkMode)}></button>
        </div>
      </div>

      <div className="card mb-16">
        <h2 className="section-title">音效</h2>
        <div className="setting-item">
          <div className="setting-item-left">
            <i className="fa-solid fa-clock"></i>
            <span className="font-medium">滴答声</span>
          </div>
          <button className={`switch${tickSound ? ' active' : ''}`} onClick={() => setTickSound(!tickSound)}></button>
        </div>
        <div className="mt-16">
          <div className="flex-between mb-4">
            <span className="text-sm text-muted">音量</span>
            <span className="text-sm font-semibold">{volume}%</span>
          </div>
          <input
            type="range"
            className="slider"
            min="0" max="100"
            value={volume}
            onChange={(e) => setVolume(parseInt(e.target.value))}
          />
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">预览</h2>
        <div className="flex-center gap-8">
          {THEMES.slice(0, 5).map((t) => (
            <span key={t.key} className="tag" style={{ background: t.color + '20', color: t.color }}>{t.name}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
