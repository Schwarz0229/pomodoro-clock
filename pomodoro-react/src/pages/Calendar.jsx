import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Calendar() {
  const navigate = useNavigate()
  const [currentDate] = useState(new Date(2026, 4, 25))

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const today = currentDate.getDate()

  const firstDayOfMonth = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const prevMonthDays = new Date(year, month, 0).getDate()

  const days = []

  // 上月末尾
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    days.push({ day: prevMonthDays - i, type: 'other' })
  }

  // 本月
  for (let i = 1; i <= daysInMonth; i++) {
    days.push({ day: i, type: 'current', isToday: i === today, hasTomatoes: i >= 1 && i <= 24 })
  }

  // 下月开头
  const remaining = 42 - days.length
  for (let i = 1; i <= remaining; i++) {
    days.push({ day: i, type: 'other' })
  }

  const [selectedDate, setSelectedDate] = useState(null)

  const records = [
    { name: '完成项目报告', time: '25分钟', tag: '工作', tagClass: 'tag-red' },
    { name: '学习新框架', time: '25分钟', tag: '学习', tagClass: 'tag-blue' },
    { name: '阅读技术文档', time: '25分钟', tag: '阅读', tagClass: 'tag-green' },
  ]

  return (
    <div className="page">
      <div className="flex-between mb-24">
        <button className="btn-icon" onClick={() => navigate('/')}>
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h1 className="text-xl font-bold">日历</h1>
        <div className="w-14"></div>
      </div>

      <div className="flex-center gap-16 mb-20">
        <button className="btn-icon"><i className="fa-solid fa-chevron-left"></i></button>
        <span className="text-xl font-bold">{year}年{month + 1}月</span>
        <button className="btn-icon"><i className="fa-solid fa-chevron-right"></i></button>
      </div>

      <div className="grid grid-cols-7" style={{ gap: 4, marginBottom: 8 }}>
        {['日', '一', '二', '三', '四', '五', '六'].map((w) => (
          <div key={w} className="text-center text-sm text-muted font-medium">{w}</div>
        ))}
      </div>

      <div className="calendar-grid">
        {days.map((d, i) => (
          <button
            key={i}
            className={`calendar-day${d.type === 'other' ? ' other-month' : ''}${d.isToday ? ' today' : ''}${d.hasTomatoes ? ' has-tomatoes' : ''}`}
            onClick={() => d.type === 'current' && setSelectedDate(d)}
          >
            {d.day}
          </button>
        ))}
      </div>

      <div className="card mt-20">
        <div className="flex-between mb-16">
          <div className="font-bold">5月25日 今日记录</div>
          <span className="tag tag-red">3 个番茄</span>
        </div>
        <div className="space-y-12">
          {records.map((r, i) => (
            <div key={i} className="flex-between">
              <div>
                <div className="font-semibold">{r.name}</div>
                <div className="text-sm text-muted mt-2">{r.time} · {r.tag}</div>
              </div>
              <span className={`tag ${r.tagClass}`}>{r.tag}</span>
            </div>
          ))}
        </div>
      </div>

      <button className="btn-primary w-full mt-24" onClick={() => navigate('/report')}>生成报告</button>
    </div>
  )
}
