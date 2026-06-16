import { Router } from 'express'
import { db } from '../db.js'

const router = Router()

// 概览（总番茄数、总时长、连续天数）
router.get('/overview', (req, res) => {
  const records = db.all('records', (r) => r.user_id === req.userId)
  const totalPomodoros = records.length
  const totalMinutes = records.reduce((s, r) => s + (r.duration || 0), 0)

  // 计算连续天数
  const dateSet = new Set(records.map((r) => r.created_at.slice(0, 10)))
  const today = localDate()
  let streak = 0
  let check = new Date()
  while (true) {
    const ds = localDate(check)
    if (dateSet.has(ds)) {
      streak++
      check.setDate(check.getDate() - 1)
    } else if (ds === today) {
      // 今天还没有记录，检查昨天
      check.setDate(check.getDate() - 1)
    } else {
      break
    }
  }

  res.json({ totalPomodoros, totalMinutes, streakDays: streak })
})

// 按日期范围统计（含标签分布）
router.get('/by-range', (req, res) => {
  const { start, end } = req.query
  if (!start && !end) return res.status(400).json({ error: '需要 start/end 参数' })

  let records = db.all('records', (r) => r.user_id === req.userId)
  records = records.filter((r) => {
    const d = r.created_at.slice(0, 10)
    return (!start || d >= start) && (!end || d <= end)
  })

  // 标签分布
  const tagDist = {}
  records.forEach((r) => {
    tagDist[r.tag_name] = (tagDist[r.tag_name] || 0) + 1
  })

  // 每日分布
  const dailyDist = {}
  records.forEach((r) => {
    const d = r.created_at.slice(0, 10)
    dailyDist[d] = (dailyDist[d] || 0) + 1
  })

  res.json({
    totalPomodoros: records.length,
    totalMinutes: records.reduce((s, r) => s + (r.duration || 0), 0),
    tagDistribution: tagDist,
    dailyDistribution: dailyDist,
    records,
  })
})

// 目标进度
router.get('/goals-progress', (req, res) => {
  const goals = db.get('goals', (g) => g.user_id === req.userId) || { daily: 8, weekly: 40 }
  const records = db.all('records', (r) => r.user_id === req.userId)
  const today = localDate()

  const todayPomodoros = records.filter((r) => r.created_at.startsWith(today)).length

  // 本周
  const now = new Date()
  const day = now.getDay()
  const monday = new Date(now)
  monday.setDate(now.getDate() - (day === 0 ? 6 : day - 1))
  const mondayStr = localDate(monday)
  const weekPomodoros = records.filter((r) => r.created_at.slice(0, 10) >= mondayStr).length

  res.json({
    daily: goals.daily,
    weekly: goals.weekly,
    todayPomodoros,
    weekPomodoros,
  })
})

function localDate(d) {
  d = d || new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export default router
