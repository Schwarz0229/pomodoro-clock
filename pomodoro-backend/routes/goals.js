import { Router } from 'express'
import { db } from '../db.js'

const router = Router()

router.get('/', (req, res) => {
  let g = db.get('goals', (g) => g.user_id === req.userId)
  if (!g) {
    db.run('goals', { user_id: req.userId, daily: 8, weekly: 40 })
    g = db.get('goals', (g) => g.user_id === req.userId)
  }
  res.json(g)
})

router.put('/', (req, res) => {
  const { daily, weekly } = req.body
  let g = db.get('goals', (g) => g.user_id === req.userId)
  if (!g) {
    db.run('goals', { user_id: req.userId, daily: 8, weekly: 40 })
  }
  const updates = {}
  if (daily !== undefined) updates.daily = daily
  if (weekly !== undefined) updates.weekly = weekly
  db.update('goals', (g) => g.user_id === req.userId, updates)
  res.json(db.get('goals', (g) => g.user_id === req.userId))
})

export default router
