import { Router } from 'express'
import { db } from '../db.js'

const router = Router()

router.get('/', (req, res) => {
  const tasks = db.all('tasks', (t) => t.user_id === req.userId)
  res.json(tasks)
})

router.post('/', (req, res) => {
  const { name, tagId, tagName, pomodoroCount } = req.body
  const task = {
    user_id: req.userId,
    name: name || '未命名任务',
    tag_id: tagId || null,
    tag_name: tagName || '',
    pomodoro_count: pomodoroCount || 1,
    completed_pomodoros: 0,
    status: 'active',
  }
  const result = db.run('tasks', task)
  res.json(db.get('tasks', (t) => t.id === result.id))
})

router.put('/:id', (req, res) => {
  const id = Number(req.params.id)
  const existing = db.get('tasks', (t) => t.id === id && t.user_id === req.userId)
  if (!existing) return res.status(404).json({ error: '任务不存在' })

  const updates = {}
  if (req.body.name !== undefined) updates.name = req.body.name
  if (req.body.tagId !== undefined) updates.tag_id = req.body.tagId
  if (req.body.tagName !== undefined) updates.tag_name = req.body.tagName
  if (req.body.completedPomodoros !== undefined) updates.completed_pomodoros = req.body.completedPomodoros
  if (req.body.status !== undefined) updates.status = req.body.status

  db.update('tasks', (t) => t.id === id, updates)
  res.json(db.get('tasks', (t) => t.id === id))
})

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id)
  const existing = db.get('tasks', (t) => t.id === id && t.user_id === req.userId)
  if (!existing) return res.status(404).json({ error: '任务不存在' })
  db.remove('tasks', (t) => t.id === id)
  res.json({ ok: true })
})

export default router
