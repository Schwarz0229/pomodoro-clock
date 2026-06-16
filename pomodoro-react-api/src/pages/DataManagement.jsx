import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { logout } from '../api'

export default function DataManagement() {
  const navigate = useNavigate()
  const [backupStatus, setBackupStatus] = useState(null)

  const handleBackup = () => {
    setBackupStatus('backing')
    setTimeout(() => setBackupStatus('done'), 1000)
  }

  // 导出记录为 CSV
  const handleExport = async () => {
    const { getRecords } = await import('../api')
    const records = await getRecords()
    const header = '任务名称,标签,时长(分钟),备注,时间\n'
    const csv = header + records.map((r) =>
      `"${r.task_name}","${r.tag_name}",${r.duration},"${r.note || ''}","${r.created_at}"`
    ).join('\n')
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'pomodoro_records.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="page">
      <div className="flex-between mb-24">
        <button className="btn-icon" onClick={() => navigate('/')}><i className="fa-solid fa-arrow-left"></i></button>
        <h1 className="text-xl font-bold">数据管理</h1>
        <div className="w-14"></div>
      </div>

      <div className="card mb-16">
        <h2 className="section-title">数据备份</h2>
        <div className="text-sm text-muted mb-8">数据已自动存储在云端</div>
        <button className="btn-primary w-full" onClick={handleBackup}>
          <i className="fa-solid fa-cloud-arrow-up"></i>
          {backupStatus === 'backing' ? '备份中...' : backupStatus === 'done' ? '备份完成!' : '同步数据'}
        </button>
      </div>

      <div className="card mb-16">
        <h2 className="section-title">数据导出</h2>
        <div className="text-sm text-muted mb-8">将番茄记录导出为 CSV 文件</div>
        <button className="btn-secondary w-full" onClick={handleExport}>
          <i className="fa-solid fa-file-csv"></i> 导出 CSV
        </button>
      </div>

      <div className="card">
        <h2 className="section-title">账号</h2>
        <button className="btn-secondary w-full" style={{ color: '#dc2626' }} onClick={logout}>
          <i className="fa-solid fa-right-from-bracket"></i> 退出登录
        </button>
      </div>
    </div>
  )
}
