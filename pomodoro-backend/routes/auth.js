import { Router } from 'express'
import { db } from '../db.js'
import jwt from 'jsonwebtoken'
import { authMiddleware, JWT_SECRET } from '../auth.js'

const router = Router()

function sign(id) { return jwt.sign({ userId: id }, JWT_SECRET, { expiresIn: '7d' }) }

// 注册
router.post('/register', (req, res) => {
  const { email, password, nickname } = req.body
  if (!email || !password) return res.status(400).json({ error: '邮箱和密码不能为空' })

  const existing = db.get('users', (u) => u.email === email)
  if (existing) return res.status(409).json({ error: '该邮箱已注册' })

  if (password.length < 6) return res.status(400).json({ error: '密码至少6位' })

  const hash = password // 简化：生产环境应使用 bcrypt
  const user = { email, password_hash: hash, nickname: nickname || '番茄爱好者', avatar: '' }
  const result = db.run('users', user)

  // 为新用户创建默认设置
  db.run('settings', { user_id: result.id, focus_time: 25, short_break: 5, long_break: 15, auto_start: 0, sound: 1, tick_sound: 1, volume: 70, dark_mode: 0, theme_color: '#ef4444' })
  // 默认目标
  db.run('goals', { user_id: result.id, daily: 8, weekly: 40 })
  // 默认标签
  const colors = ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#7c3aed', '#ec4899']
  const names = ['工作', '学习', '阅读', '写作', '思考', '创意']
  names.forEach((n, i) => db.run('tags', { user_id: result.id, name: n, color: colors[i] }))

  const token = sign(result.id)
  res.json({ token, user: { id: result.id, email, nickname: nickname || '番茄爱好者', avatar: '' } })
})

// 登录
router.post('/login', (req, res) => {
  const { email, password } = req.body
  if (!email || !password) return res.status(400).json({ error: '邮箱和密码不能为空' })

  const user = db.get('users', (u) => u.email === email)
  if (!user || user.password_hash !== password) return res.status(401).json({ error: '邮箱或密码错误' })

  const token = sign(user.id)
  res.json({ token, user: { id: user.id, email: user.email, nickname: user.nickname, avatar: user.avatar } })
})

// 获取当前用户
router.get('/me', authMiddleware, (req, res) => {
  const user = db.get('users', (u) => u.id === req.userId)
  if (!user) return res.status(404).json({ error: '用户不存在' })
  res.json({ id: user.id, email: user.email, nickname: user.nickname, avatar: user.avatar })
})

export default router
