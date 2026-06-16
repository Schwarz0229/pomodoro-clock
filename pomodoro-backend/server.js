import express from 'express'
import cors from 'cors'
import { initDb } from './db.js'
import { authMiddleware } from './auth.js'
import authRoutes from './routes/auth.js'
import recordsRoutes from './routes/records.js'
import tasksRoutes from './routes/tasks.js'
import tagsRoutes from './routes/tags.js'
import settingsRoutes from './routes/settings.js'
import goalsRoutes from './routes/goals.js'
import statsRoutes from './routes/stats.js'

const PORT = process.env.PORT || 4000

// 启动数据库，然后启动服务器
const db = await initDb()

const app = express()
app.use(cors())
app.use(express.json())

// auth 路由不加全局中间件（register/login 是公开的）
app.use('/api/auth', authRoutes)
// 以下路由需要登录
app.use('/api/records', authMiddleware, recordsRoutes)
app.use('/api/tasks', authMiddleware, tasksRoutes)
app.use('/api/tags', authMiddleware, tagsRoutes)
app.use('/api/settings', authMiddleware, settingsRoutes)
app.use('/api/goals', authMiddleware, goalsRoutes)
app.use('/api/stats', authMiddleware, statsRoutes)

app.get('/api/health', (_, res) => res.json({ ok: true }))

app.listen(PORT, () => {
  console.log(`\n  🍅 番茄钟后端已启动: http://localhost:${PORT}\n`)
})
