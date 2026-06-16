import { Router } from 'express'
import { db } from '../db.js'

const router = Router()

router.get('/', (req, res) => {
  let s = db.get('settings', (s) => s.user_id === req.userId)
  if (!s) {
    // 自动创建默认设置
    db.run('settings', { user_id: req.userId, focus_time: 25, short_break: 5, long_break: 15, auto_start: 0, sound: 1, tick_sound: 1, volume: 70, dark_mode: 0, theme_color: '#ef4444' })
    s = db.get('settings', (s) => s.user_id === req.userId)
  }
  res.json(s)
})

router.put('/', (req, res) => {
  let s = db.get('settings', (s) => s.user_id === req.userId)
  if (!s) {
    db.run('settings', { user_id: req.userId, focus_time: 25, short_break: 5, long_break: 15, auto_start: 0, sound: 1, tick_sound: 1, volume: 70, dark_mode: 0, theme_color: '#ef4444' })
    s = db.get('settings', (s) => s.user_id === req.userId)
  }
  const allowed = ['focus_time', 'short_break', 'long_break', 'auto_start', 'sound', 'tick_sound', 'volume', 'dark_mode', 'theme_color']
  const updates = {}
  for (const key of allowed) {
    if (req.body[key] !== undefined) updates[key] = req.body[key]
  }
  db.update('settings', (s) => s.user_id === req.userId, updates)
  res.json(db.get('settings', (s) => s.user_id === req.userId))
})

export default router
