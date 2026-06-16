import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function DataManagement() {
  const navigate = useNavigate()
  const [backupStatus, setBackupStatus] = useState(null)

  const handleBackup = () => {
    setBackupStatus('backing')
    setTimeout(() => setBackupStatus('done'), 1200)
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
        <div className="text-sm text-muted mb-8">上次备份: 2026年5月24日 14:30</div>
        <button className="btn-primary w-full" onClick={handleBackup}>
          <i className="fa-solid fa-cloud-arrow-up"></i>
          {backupStatus === 'backing' ? '备份中...' : backupStatus === 'done' ? '备份完成!' : '立即备份'}
        </button>
      </div>

      <div className="card mb-16">
        <h2 className="section-title">数据导出</h2>
        <div className="text-sm text-muted mb-8">将数据导出为文件保存</div>
        <div className="flex gap-12">
          <button className="flex-1 btn-secondary">
            <i className="fa-solid fa-file-csv"></i> CSV
          </button>
          <button className="flex-1 btn-secondary">
            <i className="fa-solid fa-file-code"></i> JSON
          </button>
        </div>
      </div>

      <div className="card mb-16">
        <h2 className="section-title">数据恢复</h2>
        <div className="text-sm text-muted mb-8">从备份文件恢复数据</div>
        <button className="btn-secondary w-full">
          <i className="fa-solid fa-cloud-arrow-down"></i> 选择备份文件
        </button>
      </div>

      <div className="card">
        <h2 className="section-title" style={{ color: '#dc2626' }}>危险操作</h2>
        <div className="text-sm text-muted mb-8">此操作不可恢复</div>
        <button className="btn-secondary w-full" style={{ color: '#dc2626' }}>
          <i className="fa-solid fa-trash"></i> 清除所有数据
        </button>
      </div>
    </div>
  )
}
