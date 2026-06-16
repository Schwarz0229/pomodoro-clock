import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSettings, updateSettings, getGoals } from '../store'

export default function Settings() {
  const navigate = useNavigate()
  const settings = getSettings()
  const [focusTime, setFocusTime] = useState(settings.focusTime)
  const [shortBreak, setShortBreak] = useState(settings.shortBreak)
  const [longBreak, setLongBreak] = useState(settings.longBreak)
  const [autoStart, setAutoStart] = useState(settings.autoStart)
  const [sound, setSound] = useState(settings.sound)

  const persist = (key, val) => updateSettings({ [key]: val })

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
            <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: 13 }} onClick={() => { const v = Math.max(5, focusTime - 5); setFocusTime(v); persist('focusTime', v) }}>-</button>
            <span style={{ width: 40, textAlign: 'center', color: '#1f2937', fontWeight: 600 }}>{focusTime}m</span>
            <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: 13 }} onClick={() => { const v = Math.min(60, focusTime + 5); setFocusTime(v); persist('focusTime', v) }}>+</button>
          </div>
        </div>

        <div className="setting-item">
          <div className="setting-item-left">
            <i className="fa-solid fa-mug-hot"></i>
            <span className="font-medium">短休息</span>
          </div>
          <div className="setting-item-right">
            <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: 13 }} onClick={() => { const v = Math.max(1, shortBreak - 1); setShortBreak(v); persist('shortBreak', v) }}>-</button>
            <span style={{ width: 40, textAlign: 'center', color: '#1f2937', fontWeight: 600 }}>{shortBreak}m</span>
            <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: 13 }} onClick={() => { const v = Math.min(30, shortBreak + 1); setShortBreak(v); persist('shortBreak', v) }}>+</button>
          </div>
        </div>

        <div className="setting-item">
          <div className="setting-item-left">
            <i className="fa-solid fa-bed"></i>
            <span className="font-medium">长休息</span>
          </div>
          <div className="setting-item-right">
            <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: 13 }} onClick={() => { const v = Math.max(5, longBreak - 5); setLongBreak(v); persist('longBreak', v) }}>-</button>
            <span style={{ width: 40, textAlign: 'center', color: '#1f2937', fontWeight: 600 }}>{longBreak}m</span>
            <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: 13 }} onClick={() => { const v = Math.min(60, longBreak + 5); setLongBreak(v); persist('longBreak', v) }}>+</button>
          </div>
        </div>

        <div className="setting-item">
          <div className="setting-item-left">
            <i className="fa-solid fa-forward-step"></i>
            <span className="font-medium">自动开始下一轮</span>
          </div>
          <button className={`switch${autoStart ? ' active' : ''}`} onClick={() => { setAutoStart(!autoStart); persist('autoStart', !autoStart) }}></button>
        </div>

        <div className="setting-item">
          <div className="setting-item-left">
            <i className="fa-solid fa-bell"></i>
            <span className="font-medium">结束提示音</span>
          </div>
          <button className={`switch${sound ? ' active' : ''}`} onClick={() => { setSound(!sound); persist('sound', !sound) }}></button>
        </div>
      </div>

      <div className="card mt-16">
        <h2 className="section-title">通用设置</h2>
        {[
          { icon: 'fa-tag', label: '标签管理', desc: '工作、学习、阅读...', path: '/tag-management' },
          { icon: 'fa-bullseye', label: '目标设置', desc: `每日 ${getGoals().daily} 番茄`, path: '/goal-setting' },
          { icon: 'fa-palette', label: '个性化', desc: '主题、音效', path: '/personalization' },
          { icon: 'fa-database', label: '数据管理', desc: '备份与导出', path: '/data-management' },
        ].map((m, i) => (
          <div key={i} className="setting-item" style={{ cursor: 'pointer' }} onClick={() => navigate(m.path)}>
            <div className="setting-item-left">
              <i className={`fa-solid ${m.icon}`}></i>
              <span className="font-medium">{m.label}</span>
            </div>
            <div className="setting-item-right">
              <span>{m.desc}</span>
              <i className="fa-solid fa-chevron-right"></i>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
