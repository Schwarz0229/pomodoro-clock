// ========== 后端 API 客户端 ==========

const BASE = 'http://localhost:4000/api'

function headers() {
  const h = { 'Content-Type': 'application/json' }
  const token = localStorage.getItem('pomodoro_token')
  if (token) h['Authorization'] = 'Bearer ' + token
  return h
}

async function request(method, path, body) {
  const res = await fetch(BASE + path, {
    method,
    headers: headers(),
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || '请求失败')
  return data
}

// ---------- 认证 ----------
export async function login(email, password) {
  const data = await request('POST', '/auth/login', { email, password })
  localStorage.setItem('pomodoro_token', data.token)
  localStorage.setItem('pomodoro_user', JSON.stringify(data.user))
  return data
}

export async function register(email, password, nickname) {
  const data = await request('POST', '/auth/register', { email, password, nickname })
  localStorage.setItem('pomodoro_token', data.token)
  localStorage.setItem('pomodoro_user', JSON.stringify(data.user))
  return data
}

export function logout() {
  localStorage.removeItem('pomodoro_token')
  localStorage.removeItem('pomodoro_user')
  window.location.hash = '#/login'
}

export function getToken() {
  return localStorage.getItem('pomodoro_token')
}

export function getUser() {
  try { return JSON.parse(localStorage.getItem('pomodoro_user')) } catch { return null }
}

// ---------- 番茄记录 ----------
export async function getRecords(date) {
  const params = date ? `?date=${date}` : ''
  const data = await request('GET', '/records' + params)
  return data
}

export async function addRecord(record) {
  return request('POST', '/records', record)
}

export async function deleteRecord(id) {
  return request('DELETE', '/records/' + id)
}

export async function getRecordsByDate(dateStr) {
  return getRecords(dateStr)
}

export async function getRecordsByRange(start, end) {
  const data = await request('GET', `/records?start=${start}&end=${end}`)
  return data
}

function localDate(d) {
  d = d || new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export async function getTodayRecords() {
  return getRecordsByDate(localDate())
}

export async function getThisWeekRecords() {
  const now = new Date()
  const day = now.getDay()
  const monday = new Date(now)
  monday.setDate(now.getDate() - (day === 0 ? 6 : day - 1))
  return getRecordsByRange(localDate(monday), localDate(now))
}

export async function getThisMonthRecords() {
  const now = new Date()
  const start = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`
  return getRecordsByRange(start, localDate(now))
}

// 获取某月有番茄的天数集合
export async function getTomatoDays(year, month) {
  const prefix = `${year}-${String(month + 1).padStart(2, '0')}`
  const firstDay = `${prefix}-01`
  const lastDay = `${prefix}-${String(new Date(year, month + 1, 0).getDate()).padStart(2, '0')}`
  const records = await getRecordsByRange(firstDay, lastDay)
  const days = new Set()
  records.forEach((r) => {
    days.add(parseInt(r.created_at.slice(8, 10)))
  })
  return days
}

// ---------- 任务 ----------
export async function getTasks() {
  return request('GET', '/tasks')
}

export async function addTask(task) {
  return request('POST', '/tasks', task)
}

export async function updateTask(id, data) {
  return request('PUT', '/tasks/' + id, data)
}

export async function deleteTask(id) {
  return request('DELETE', '/tasks/' + id)
}

// ---------- 标签 ----------
export async function getTags() {
  return request('GET', '/tags')
}

export async function addTag(tag) {
  return request('POST', '/tags', tag)
}

export async function updateTag(id, data) {
  return request('PUT', '/tags/' + id, data)
}

export async function deleteTag(id) {
  return request('DELETE', '/tags/' + id)
}

// ---------- 字段转换 ----------
function normalizeSettings(raw) {
  return {
    focusTime: raw?.focus_time ?? 25,
    shortBreak: raw?.short_break ?? 5,
    longBreak: raw?.long_break ?? 15,
    autoStart: !!raw?.auto_start,
    sound: !!raw?.sound,
    tickSound: !!raw?.tick_sound,
    volume: raw?.volume ?? 70,
    darkMode: !!raw?.dark_mode,
    themeColor: raw?.theme_color ?? '#ef4444',
  }
}

const SETTINGS_KEY_MAP = {
  focusTime: 'focus_time', shortBreak: 'short_break', longBreak: 'long_break',
  autoStart: 'auto_start', sound: 'sound', tickSound: 'tick_sound',
  volume: 'volume', darkMode: 'dark_mode', themeColor: 'theme_color',
}

function serializeSettings(s) {
  const out = {}
  for (const [k, v] of Object.entries(s)) {
    const dbKey = SETTINGS_KEY_MAP[k] || k
    out[dbKey] = typeof v === 'boolean' ? (v ? 1 : 0) : v
  }
  return out
}

// ---------- 设置 ----------
export async function getSettings() {
  const raw = await request('GET', '/settings')
  return normalizeSettings(raw)
}

export async function updateSettings(data) {
  const body = serializeSettings(data)
  const raw = await request('PUT', '/settings', body)
  return normalizeSettings(raw)
}

// ---------- 目标 ----------
export async function getGoals() {
  const raw = await request('GET', '/goals')
  return { daily: raw?.daily ?? 8, weekly: raw?.weekly ?? 40 }
}

export async function updateGoals(data) {
  const raw = await request('PUT', '/goals', data)
  return { daily: raw?.daily ?? 8, weekly: raw?.weekly ?? 40 }
}

// ---------- 统计 ----------
export async function getOverview() {
  return request('GET', '/stats/overview')
}

export async function getGoalsProgress() {
  return request('GET', '/stats/goals-progress')
}

// ---------- 连续专注天数 ----------
export async function getStreakDays() {
  const data = await getOverview()
  return data.streakDays || 0
}
