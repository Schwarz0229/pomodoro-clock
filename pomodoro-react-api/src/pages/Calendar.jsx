import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getTomatoDays, getRecords } from '../api'

export default function Calendar() {
  const navigate = useNavigate()
  const [viewDate, setViewDate] = useState(new Date())
  const [tomatoDays, setTomatoDays] = useState(new Set())
  const [dayRecords, setDayRecords] = useState([])
  const [selectedDay, setSelectedDay] = useState(null)

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const today = new Date().getDate()
  const isCurrentMonth = year === new Date().getFullYear() && month === new Date().getMonth()

  useEffect(() => {
    getTomatoDays(year, month).then(setTomatoDays)
    if (selectedDay) loadDayRecords()
  }, [viewDate, selectedDay])

  const loadDayRecords = async () => {
    const prefix = `${year}-${String(month + 1).padStart(2, '0')}`
    const ds = `${prefix}-${String(selectedDay.day).padStart(2, '0')}`
    const records = await getRecords(ds)
    setDayRecords(records)
  }

  const firstDayOfMonth = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const prevMonthDays = new Date(year, month, 0).getDate()

  const days = []
  for (let i = firstDayOfMonth - 1; i >= 0; i--) days.push({ day: prevMonthDays - i, type: 'other' })
  for (let i = 1; i <= daysInMonth; i++) {
    days.push({ day: i, type: 'current', isToday: isCurrentMonth && i === today, hasTomatoes: tomatoDays.has(i) })
  }
  for (let i = 1; days.length < 42; i++) days.push({ day: i, type: 'other' })

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1))
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1))

  return (
    <div className="page">
      <div className="flex-between mb-24">
        <button className="btn-icon" onClick={() => navigate('/')}><i className="fa-solid fa-arrow-left"></i></button>
        <h1 className="text-xl font-bold">日历</h1>
        <div className="w-14"></div>
      </div>

      <div className="flex-center gap-16 mb-20">
        <button className="btn-icon" onClick={prevMonth}><i className="fa-solid fa-chevron-left"></i></button>
        <span className="text-xl font-bold">{year}年{month + 1}月</span>
        <button className="btn-icon" onClick={nextMonth}><i className="fa-solid fa-chevron-right"></i></button>
      </div>

      <div className="grid grid-cols-7" style={{ gap: 4, marginBottom: 8 }}>
        {['日', '一', '二', '三', '四', '五', '六'].map((w) => <div key={w} className="text-center text-sm text-muted font-medium">{w}</div>)}
      </div>

      <div className="calendar-grid">
        {days.map((d, i) => (
          <button key={i} className={`calendar-day${d.type === 'other' ? ' other-month' : ''}${d.isToday ? ' today' : ''}${d.hasTomatoes ? ' has-tomatoes' : ''}`}
            onClick={() => d.type === 'current' && setSelectedDay(d)}>{d.day}</button>
        ))}
      </div>

      <div className="card mt-20">
        <div className="flex-between mb-16">
          <div className="font-bold">{selectedDay ? `${month + 1}月${selectedDay.day}日` : `${month + 1}月${today}日`} 记录</div>
          <span className="tag tag-red">{dayRecords.length} 个番茄</span>
        </div>
        {dayRecords.length === 0 ? (
          <div className="text-center text-muted text-sm" style={{ padding: '20px 0' }}>当天无记录</div>
        ) : dayRecords.map((r, i) => (
          <div key={i} className="flex-between" style={{ marginBottom: i < dayRecords.length - 1 ? 12 : 0 }}>
            <div><div className="font-semibold">{r.task_name}</div><div className="text-sm text-muted mt-2">{r.duration}分钟 · {r.tag_name}</div></div>
            <span className="tag tag-red">{r.tag_name}</span>
          </div>
        ))}
      </div>

      <button className="btn-primary w-full mt-24" onClick={() => navigate('/report')}>生成报告</button>
    </div>
  )
}
