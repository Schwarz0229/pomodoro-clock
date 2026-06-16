import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getRecords, getStreakDays } from '../store'

export default function Profile() {
  const navigate = useNavigate()
  const [totalPomodoros, setTotalPomodoros] = useState(0)
  const [totalMinutes, setTotalMinutes] = useState(0)
  const [completionRate, setCompletionRate] = useState(0)
  const [streakDays, setStreakDays] = useState(0)
  const [level, setLevel] = useState(1)

  useEffect(() => {
    const records = getRecords()
    const total = records.length
    setTotalPomodoros(total)
    const mins = records.reduce((s, r) => s + r.duration, 0)
    setTotalMinutes(mins)
    setStreakDays(getStreakDays())
    setLevel(Math.floor(total / 20) + 1)
    // 简单完成率：总番茄数 / (总番茄数 + 2) 模拟
    setCompletionRate(total > 0 ? Math.round(total / (total + 2) * 100) : 92)
  }, [])

  const hours = Math.floor(totalMinutes / 60)

  const achievements = [
    { icon: 'fa-trophy', bg: 'bg-yellow-50', color: 'text-yellow-600', label: '专注新星', unlocked: totalPomodoros >= 1 },
    { icon: 'fa-fire', bg: 'bg-orange-50', color: 'text-orange-600', label: '连续专注', unlocked: streakDays >= 3 },
    { icon: 'fa-star', bg: 'bg-purple-50', color: 'text-purple-600', label: '月度达人', unlocked: totalPomodoros >= 20 },
    { icon: 'fa-gem', bg: 'bg-gray-100', color: 'text-gray-400', label: '毅力大师', locked: true, unlocked: totalPomodoros >= 100 },
  ]

  const quickActions = [
    { icon: 'fa-plus', bg: 'bg-primary/10', color: 'text-primary', label: '快速记录', path: '/quick-record' },
    { icon: 'fa-clock', bg: 'bg-blue-50', color: 'text-blue-600', label: '时间线', path: '/timeline' },
    { icon: 'fa-calendar', bg: 'bg-green-50', color: 'text-green-600', label: '日历', path: '/calendar' },
    { icon: 'fa-file-lines', bg: 'bg-purple-50', color: 'text-purple-600', label: '报告', path: '/report' },
  ]

  const menus = [
    { icon: 'fa-gear', label: '设置中心', path: '/settings' },
    { icon: 'fa-tag', label: '标签管理', path: '/tag-management' },
    { icon: 'fa-bullseye', label: '目标设置', path: '/goal-setting' },
    { icon: 'fa-palette', label: '个性化', path: '/personalization' },
    { icon: 'fa-database', label: '数据管理', path: '/data-management' },
  ]

  const levelNames = ['', '初入江湖', '新手上路', '渐入佳境', '专注学徒', '效率达人', '番茄侠客', '自律大师', '专注达人', '传奇番茄']

  return (
    <div className="page">
      <div className="flex justify-end mb-24">
        <button className="btn-icon">
          <i className="fa-solid fa-pen"></i>
        </button>
      </div>

      <div className="text-center mb-24">
        <div className="avatar-circle mx-auto">
          <i className="fa-solid fa-user"></i>
        </div>
        <h1 className="text-2xl font-bold mt-4">番茄爱好者</h1>
        <p className="text-muted mt-2">Lv.{level} {levelNames[Math.min(level, 9)]}</p>
        <div className="flex-center" style={{ gap: 4, marginTop: 8 }}>
          <i className="fa-solid fa-fire text-orange-500"></i>
          <span className="text-sm">连续专注 {streakDays} 天</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8 mb-24">
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">{totalPomodoros}</div>
          <div className="text-xs text-muted mt-1">番茄数</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">{hours}h</div>
          <div className="text-xs text-muted mt-1">专注时长</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">{completionRate}%</div>
          <div className="text-xs text-muted mt-1">完成率</div>
        </div>
      </div>

      <div className="card mb-16">
        <div className="font-semibold mb-12">快捷入口</div>
        <div className="grid grid-cols-4 gap-8">
          {quickActions.map((a, i) => (
            <button key={i} className="action-btn" onClick={() => navigate(a.path)}>
              <div className={`w-14 h-14 mx-auto rounded-xl ${a.bg} flex-center mb-4`}>
                <i className={`fa-solid ${a.icon} ${a.color}`}></i>
              </div>
              <div className="text-xs font-medium">{a.label}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="card mb-12">
        <div className="font-semibold mb-12">我的成就</div>
        <div className="flex flex-wrap" style={{ gap: 16 }}>
          {achievements.map((a, i) => (
            <div key={i} className={`achievement-card${!a.unlocked ? ' locked' : ''}`}>
              <div className={`w-12 h-12 rounded-xl ${a.unlocked ? a.bg : 'bg-gray-100'} flex-center`}>
                <i className={`fa-solid ${a.unlocked ? a.icon : 'fa-lock'} ${a.unlocked ? a.color : 'text-gray-400'}`}></i>
              </div>
              <div className={`text-xs font-medium mt-3 ${!a.unlocked ? 'text-muted' : ''}`}>
                {a.unlocked ? a.label : '解锁中'}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="space-y-12">
          {menus.map((m, i) => (
            <div key={i}>
              <button
                className="w-full text-left"
                style={{ background: 'none', border: 'none', fontFamily: 'inherit', cursor: 'pointer', padding: 0 }}
                onClick={() => navigate(m.path)}
              >
                <div className="flex-between">
                  <div className="flex-center gap-10">
                    <i className={`fa-solid ${m.icon} text-muted`}></i>
                    <span className="font-medium">{m.label}</span>
                  </div>
                  <i className="fa-solid fa-chevron-right text-muted"></i>
                </div>
              </button>
              {i < menus.length - 1 && <div className="h-px bg-gray-100 mt-12"></div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
