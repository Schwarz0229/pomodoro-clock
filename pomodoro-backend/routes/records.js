import { Router } from 'express'
import { db } from '../db.js'

const router = Router()

// 查询记录
router.get('/', (req, res) => {
  const { date, start, end } = req.query

  let records = db.all('records', (r) => r.user_id === req.userId)

  if (date) {
    records = records.filter((r) => r.created_at.startsWith(date))
  } else if (start && end) {
    const e = end + ' 23:59:59'
    records = records.filter((r) => r.created_at >= start && r.created_at <= e)
  }

  // 按创建时间倒序
  records.sort((a, b) => b.created_at.localeCompare(a.created_at))
  res.json(records)
})

// 新增记录
router.post('/', (req, res) => {
  const { taskId, taskName, tagId, tagName, duration, note, startTime, endTime } = req.body

  const record = {
    user_id: req.userId,
    task_id: taskId || null,
    task_name: taskName || '未命名任务',
    tag_id: tagId || null,
    tag_name: tagName || '未分类',
    duration: duration || 25,
    note: note || '',
    start_time: startTime || null,
    end_time: endTime || null,
  }

  const result = db.run('records', record)
  const created = db.get('records', (r) => r.id === result.id)
  res.json(created)
})

// 删除记录
router.delete('/:id', (req, res) => {
  const record = db.get('records', (r) => r.id === Number(req.params.id) && r.user_id === req.userId)
  if (!record) return res.status(404).json({ error: '记录不存在' })
  db.remove('records', (r) => r.id === Number(req.params.id))
  res.json({ ok: true })
})

export default router
