import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Settings() {
  const navigate = useNavigate()
  const [focusTime, setFocusTime] = useState(25)
  const [shortBreak, setShortBreak] = useState(5)
  const [longBreak, setLongBreak] = useState(15)
  const [autoStart, setAutoStart] = useState(false)
  const [sound, setSound] = useState(true)

  return (
    <div className="page">
      <div className="flex-between mb-24">
        <button className="btn-icon" onClick={() => navigate('/')}>
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h1 className="text-xl font-bold">设置</h1>
        <div className="w-14"></div>
      </div>

      <div className="card">
        <h2 className="section-title">番茄钟设置</h2>

        <div className="setting-item">
          <div className="setting-item-left">
            <i className="fa-solid fa-clock"></i>
            <span className="font-medium">专注时长</span>
          </div>
          <div className="setting-item-right">
            <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: 13 }} onClick={() => setFocusTime(Math.max(5, focusTime - 5))}>-</button>
            <span style={{ width: 40, textAlign: 'center', color: '#1f2937', fontWeight: 600 }}>{focusTime}m</span>
            <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: 13 }} onClick={() => setFocusTime(Math.min(60, focusTime + 5))}>+</button>
          </div>
        </div>

        <div className="setting-item">
          <div className="setting-item-left">
            <i className="fa-solid fa-mug-hot"></i>
            <span className="font-medium">短休息</span>
          </div>
          <div className="setting-item-right">
            <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: 13 }} onClick={() => setShortBreak(Math.max(1, shortBreak - 1))}>-</button>
            <span style={{ width: 40, textAlign: 'center', color: '#1f2937', fontWeight: 600 }}>{shortBreak}m</span>
            <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: 13 }} onClick={() => setShortBreak(Math.min(30, shortBreak + 1))}>+</button>
          </div>
        </div>

        <div className="setting-item">
          <div className="setting-item-left">
            <i className="fa-solid fa-bed"></i>
            <span className="font-medium">长休息</span>
          </div>
          <div className="setting-item-right">
            <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: 13 }} onClick={() => setLongBreak(Math.max(5, longBreak - 5))}>-</button>
            <span style={{ width: 40, textAlign: 'center', color: '#1f2937', fontWeight: 600 }}>{longBreak}m</span>
            <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: 13 }} onClick={() => setLongBreak(Math.min(60, longBreak + 5))}>+</button>
          </div>
        </div>

        <div className="setting-item">
          <div className="setting-item-left">
            <i className="fa-solid fa-forward-step"></i>
            <span className="font-medium">自动开始下一轮</span>
          </div>
          <button className={`switch${autoStart ? ' active' : ''}`} onClick={() => setAutoStart(!autoStart)}></button>
        </div>

        <div className="setting-item">
          <div className="setting-item-left">
            <i className="fa-solid fa-bell"></i>
            <span className="font-medium">结束提示音</span>
          </div>
          <button className={`switch${sound ? ' active' : ''}`} onClick={() => setSound(!sound)}></button>
        </div>
      </div>

      <div className="card mt-16">
        <h2 className="section-title">通用设置</h2>
        <div className="setting-item">
          <div className="setting-item-left">
            <i className="fa-solid fa-tag"></i>
            <span className="font-medium">标签管理</span>
          </div>
          <div className="setting-item-right" onClick={() => navigate('/tag-management')} style={{ cursor: 'pointer' }}>
            <span>工作、学习、阅读...</span>
            <i className="fa-solid fa-chevron-right"></i>
          </div>
        </div>
        <div className="setting-item">
          <div className="setting-item-left">
            <i className="fa-solid fa-bullseye"></i>
            <span className="font-medium">目标设置</span>
          </div>
          <div className="setting-item-right" onClick={() => navigate('/goal-setting')} style={{ cursor: 'pointer' }}>
            <span>8 个番茄/天</span>
            <i className="fa-solid fa-chevron-right"></i>
          </div>
        </div>
        <div className="setting-item">
          <div className="setting-item-left">
            <i className="fa-solid fa-palette"></i>
            <span className="font-medium">个性化</span>
          </div>
          <div className="setting-item-right" onClick={() => navigate('/personalization')} style={{ cursor: 'pointer' }}>
            <span>主题、音效</span>
            <i className="fa-solid fa-chevron-right"></i>
          </div>
        </div>
        <div className="setting-item">
          <div className="setting-item-left">
            <i className="fa-solid fa-database"></i>
            <span className="font-medium">数据管理</span>
          </div>
          <div className="setting-item-right" onClick={() => navigate('/data-management')} style={{ cursor: 'pointer' }}>
            <span>备份与导出</span>
            <i className="fa-solid fa-chevron-right"></i>
          </div>
        </div>
      </div>
    </div>
  )
}
