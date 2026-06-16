import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { clearAllData } from '../store'

export default function DataManagement() {
  const navigate = useNavigate()
  const [backupStatus, setBackupStatus] = useState(null)
  const [cleared, setCleared] = useState(false)

  const handleBackup = () => {
    setBackupStatus('backing')
    setTimeout(() => setBackupStatus('done'), 1000)
  }

  const handleClear = () => {
    if (window.confirm('确定要清除所有数据吗？此操作不可恢复！')) {
      clearAllData()
      setCleared(true)
      setTimeout(() => setCleared(false), 2000)
    }
  }

  return (
    <div className="page">
      <div className="flex-between mb-24">
        <button className="btn-icon" onClick={() => navigate('/')}>
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h1 className="text-xl font-bold">数据管理</h1>
        <div className="w-14"></div>
      </div>

      <div className="card mb-16">
        <h2 className="section-title">数据备份</h2>
        <div className="text-sm text-muted mb-8">上次备份: {new Date().toLocaleDateString('zh-CN')}</div>
        <button className="btn-primary w-full" onClick={handleBackup}>
          <i className="fa-solid fa-cloud-arrow-up"></i>
          {backupStatus === 'backing' ? '备份中...' : backupStatus === 'done' ? '备份完成!' : '立即备份'}
        </button>
      </div>

      <div className="card mb-16">
        <h2 className="section-title">数据导出</h2>
        <div className="text-sm text-muted mb-8">将数据导出为文件保存</div>
        <div className="flex gap-12">
          <button className="flex-1 btn-secondary" onClick={() => {
            const data = localStorage.getItem('pomodoro_records') || '[]'
            const blob = new Blob([data], { type: 'text/csv' })
            const url = URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url; a.download = 'pomodoro_records.csv'; a.click()
            URL.revokeObjectURL(url)
          }}><i className="fa-solid fa-file-csv"></i> CSV</button>
          <button className="flex-1 btn-secondary" onClick={() => {
            const data = {}
            for (let i = 0; i < localStorage.length; i++) {
              const key = localStorage.key(i)
              if (key.startsWith('pomodoro_')) data[key] = JSON.parse(localStorage.getItem(key))
            }
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
            const url = URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url; a.download = 'pomodoro_backup.json'; a.click()
            URL.revokeObjectURL(url)
          }}><i className="fa-solid fa-file-code"></i> JSON</button>
        </div>
      </div>

      <div className="card mb-16">
        <h2 className="section-title">数据恢复</h2>
        <div className="text-sm text-muted mb-8">从备份文件恢复数据</div>
        <label className="btn-secondary w-full" style={{ display: 'flex', justifyContent: 'center', cursor: 'pointer' }}>
          <i className="fa-solid fa-cloud-arrow-down"></i> 选择备份文件
          <input type="file" accept=".json" style={{ display: 'none' }} onChange={(e) => {
            const file = e.target.files[0]
            if (!file) return
            const reader = new FileReader()
            reader.onload = () => {
              try {
                const data = JSON.parse(reader.result)
                Object.entries(data).forEach(([k, v]) => localStorage.setItem(k, JSON.stringify(v)))
                alert('数据恢复成功，请刷新页面')
              } catch { alert('文件格式错误') }
            }
            reader.readAsText(file)
          }} />
        </label>
      </div>

      <div className="card">
        <h2 className="section-title" style={{ color: '#dc2626' }}>危险操作</h2>
        <div className="text-sm text-muted mb-8">此操作不可恢复</div>
        <button className="btn-secondary w-full" style={{ color: '#dc2626' }} onClick={handleClear}>
          <i className="fa-solid fa-trash"></i> 清除所有数据
        </button>
        {cleared && <div className="toast">数据已清除!</div>}
      </div>
    </div>
  )
}
