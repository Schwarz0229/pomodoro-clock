import { readFileSync, writeFileSync, existsSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DB_PATH = join(__dirname, 'data.json')

// ========== JSON 文件数据库 ==========

function load() {
  if (!existsSync(DB_PATH)) return { users: [], tasks: [], tags: [], records: [], settings: [], goals: [], _nextId: 1 }
  return JSON.parse(readFileSync(DB_PATH, 'utf-8'))
}

function save(data) {
  writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8')
}

function nextId(data) {
  return data._nextId++
}

// ========== 数据库操作对象（模拟 sql.js prepare 接口） ==========

export const db = {
  // 这个方法代替了 prepare(sql).all/get/run
  run: (table, obj) => {
    const data = load()
    obj.id = nextId(data)
    obj.created_at = obj.created_at || formatDateTime()
    data[table].push(obj)
    save(data)
    return { id: obj.id }
  },
  
  get: (table, filter) => {
    const data = load()
    return data[table].find(filter) || null
  },
  
  all: (table, filter) => {
    const data = load()
    return filter ? data[table].filter(filter) : data[table]
  },
  
  update: (table, filter, updates) => {
    const data = load()
    const item = data[table].find(filter)
    if (!item) return null
    Object.assign(item, updates)
    save(data)
    return item
  },
  
  remove: (table, filter) => {
    const data = load()
    const idx = data[table].findIndex(filter)
    if (idx === -1) return false
    data[table].splice(idx, 1)
    save(data)
    return true
  },
}

export function initDb() {
  if (!existsSync(DB_PATH)) {
    save({ users: [], tasks: [], tags: [], records: [], settings: [], goals: [], _nextId: 1 })
  }
  console.log('  📦 数据库已就绪: ' + DB_PATH)
  return db
}

function formatDateTime() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

export default db
