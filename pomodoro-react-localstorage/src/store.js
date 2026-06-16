// ========== localStorage 数据存储层 ==========
// 所有数据的读写都通过这个文件，不直接操作 localStorage

const KEYS = {
  RECORDS: 'pomodoro_records',
  TASKS: 'pomodoro_tasks',
  TAGS: 'pomodoro_tags',
  SETTINGS: 'pomodoro_settings',
  GOALS: 'pomodoro_goals',
}

// ---------- 通用读写 ----------
function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch { return fallback }
}

function save(key, data) {
  localStorage.setItem(key, JSON.stringify(data))
}

// ---------- 番茄记录 ----------
export function getRecords() {
  return load(KEYS.RECORDS, [])
}

export function addRecord(record) {
  const records = getRecords()
  const newRecord = {
    id: Date.now().toString(),
    taskId: record.taskId || '',
    taskName: record.taskName || '未命名任务',
    tagId: record.tagId || '',
    tagName: record.tagName || '未分类',
    duration: record.duration || 25,
    startTime: record.startTime || new Date().toISOString(),
    endTime: record.endTime || new Date().toISOString(),
    note: record.note || '',
    createdAt: new Date().toISOString(),
  }
  records.unshift(newRecord)
  save(KEYS.RECORDS, records)
  return newRecord
}

export function getRecordsByDate(dateStr) {
  return getRecords().filter((r) => r.createdAt.startsWith(dateStr))
}

export function getRecordsByRange(startDate, endDate) {
  return getRecords().filter((r) => {
    const d = r.createdAt.slice(0, 10)
    return d >= startDate && d <= endDate
  })
}

export function getTodayRecords() {
  const today = new Date().toISOString().slice(0, 10)
  return getRecordsByDate(today)
}

export function getThisWeekRecords() {
  const now = new Date()
  const day = now.getDay()
  const monday = new Date(now)
  monday.setDate(now.getDate() - (day === 0 ? 6 : day - 1))
  const start = monday.toISOString().slice(0, 10)
  const end = now.toISOString().slice(0, 10)
  return getRecordsByRange(start, end)
}

export function getThisMonthRecords() {
  const now = new Date()
  const start = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`
  const end = now.toISOString().slice(0, 10)
  return getRecordsByRange(start, end)
}

// 获取某个月份有番茄记录的天数集合
export function getTomatoDays(year, month) {
  const prefix = `${year}-${String(month + 1).padStart(2, '0')}`
  const days = new Set()
  getRecords().forEach((r) => {
    if (r.createdAt.startsWith(prefix)) {
      days.add(parseInt(r.createdAt.slice(8, 10)))
    }
  })
  return days
}

// 清除所有数据
export function clearAllData() {
  Object.values(KEYS).forEach((k) => localStorage.removeItem(k))
}

// ---------- 任务 ----------
const DEFAULT_TASKS = [
  { id: '1', name: '完成项目报告', tagId: '1', tagName: '工作', pomodoroCount: 5, completedPomodoros: 3, status: 'active' },
  { id: '2', name: '学习React框架', tagId: '2', tagName: '学习', pomodoroCount: 4, completedPomodoros: 2, status: 'active' },
  { id: '3', name: '阅读技术文档', tagId: '3', tagName: '阅读', pomodoroCount: 2, completedPomodoros: 1, status: 'active' },
]

export function getTasks() {
  return load(KEYS.TASKS, DEFAULT_TASKS)
}

export function addTask(task) {
  const tasks = getTasks()
  const newTask = {
    id: Date.now().toString(),
    name: task.name,
    tagId: task.tagId || '',
    tagName: task.tagName || '',
    pomodoroCount: task.pomodoroCount || 1,
    completedPomodoros: 0,
    status: 'active',
    createdAt: new Date().toISOString(),
  }
  tasks.push(newTask)
  save(KEYS.TASKS, tasks)
  return newTask
}

export function updateTask(id, data) {
  const tasks = getTasks().map((t) => (t.id === id ? { ...t, ...data } : t))
  save(KEYS.TASKS, tasks)
}

export function deleteTask(id) {
  save(KEYS.TASKS, getTasks().filter((t) => t.id !== id))
}

// 任务完成番茄数 +1
export function incrementTaskPomodoro(taskId) {
  const tasks = getTasks().map((t) =>
    t.id === taskId ? { ...t, completedPomodoros: t.completedPomodoros + 1, status: t.completedPomodoros + 1 >= t.pomodoroCount ? 'completed' : 'active' } : t
  )
  save(KEYS.TASKS, tasks)
}

// ---------- 标签 ----------
const DEFAULT_TAGS = [
  { id: '1', name: '工作', color: '#ef4444' },
  { id: '2', name: '学习', color: '#3b82f6' },
  { id: '3', name: '阅读', color: '#22c55e' },
  { id: '4', name: '写作', color: '#f59e0b' },
  { id: '5', name: '思考', color: '#7c3aed' },
  { id: '6', name: '创意', color: '#ec4899' },
]

export function getTags() {
  return load(KEYS.TAGS, DEFAULT_TAGS)
}

export function addTag(tag) {
  const tags = getTags()
  const newTag = { id: Date.now().toString(), name: tag.name, color: tag.color || '#6b7280' }
  tags.push(newTag)
  save(KEYS.TAGS, tags)
  return newTag
}

export function updateTag(id, data) {
  const tags = getTags().map((t) => (t.id === id ? { ...t, ...data } : t))
  save(KEYS.TAGS, tags)
}

export function deleteTag(id) {
  save(KEYS.TAGS, getTags().filter((t) => t.id !== id))
}

// ---------- 设置 ----------
const DEFAULT_SETTINGS = {
  focusTime: 25,
  shortBreak: 5,
  longBreak: 15,
  autoStart: false,
  sound: true,
  tickSound: true,
  volume: 70,
  darkMode: false,
  themeColor: '#ef4444',
}

export function getSettings() {
  return load(KEYS.SETTINGS, DEFAULT_SETTINGS)
}

export function updateSettings(data) {
  save(KEYS.SETTINGS, { ...getSettings(), ...data })
}

// ---------- 目标 ----------
const DEFAULT_GOALS = {
  daily: 8,
  weekly: 40,
}

export function getGoals() {
  return load(KEYS.GOALS, DEFAULT_GOALS)
}

export function updateGoals(data) {
  save(KEYS.GOALS, { ...getGoals(), ...data })
}

// ---------- 连续专注天数 ----------
export function getStreakDays() {
  const records = getRecords()
  if (records.length === 0) return 0

  const dateSet = new Set(records.map((r) => r.createdAt.slice(0, 10)))
  let streak = 0
  const now = new Date()
  // 检查从今天往回推，连续多少天有记录
  for (let i = 0; i < 365; i++) {
    const d = new Date(now)
    d.setDate(d.getDate() - i)
    const ds = d.toISOString().slice(0, 10)
    if (dateSet.has(ds)) {
      streak++
    } else {
      if (i === 0) continue // 今天还没记录不算断
      break
    }
  }
  return streak
}
