import { Router } from 'express'
import { db } from '../db.js'

const router = Router()

router.get('/', (req, res) => {
  const tags = db.all('tags', (t) => t.user_id === req.userId)
  res.json(tags)
})

router.post('/', (req, res) => {
  const { name, color } = req.body
  const tag = { user_id: req.userId, name: name || '新标签', color: color || '#6b7280' }
  const result = db.run('tags', tag)
  res.json(db.get('tags', (t) => t.id === result.id))
})

router.put('/:id', (req, res) => {
  const id = Number(req.params.id)
  const existing = db.get('tags', (t) => t.id === id && t.user_id === req.userId)
  if (!existing) return res.status(404).json({ error: '标签不存在' })
  const updates = {}
  if (req.body.name !== undefined) updates.name = req.body.name
  if (req.body.color !== undefined) updates.color = req.body.color
  db.update('tags', (t) => t.id === id, updates)
  res.json(db.get('tags', (t) => t.id === id))
})

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id)
  const existing = db.get('tags', (t) => t.id === id && t.user_id === req.userId)
  if (!existing) return res.status(404).json({ error: '标签不存在' })
  db.remove('tags', (t) => t.id === id)
  res.json({ ok: true })
})

export default router
