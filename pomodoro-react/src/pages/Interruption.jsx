import { useNavigate } from 'react-router-dom'

export default function Interruption() {
  const navigate = useNavigate()

  return (
    <div className="page">
      <div className="flex-between mb-24">
        <button className="btn-icon" onClick={() => navigate('/')}>
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h1 className="text-xl font-bold">被打断</h1>
        <div className="w-14"></div>
      </div>

      <div className="card text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-orange-50 flex-center mb-12" style={{ width: 80, height: 80 }}>
          <i className="fa-solid fa-triangle-exclamation text-orange-600" style={{ fontSize: 36 }}></i>
        </div>
        <div className="text-lg font-bold mb-8">当前番茄被打断</div>
        <div className="text-sm text-muted mb-16">你可以选择暂停、放弃或继续专注</div>

        <div className="flex gap-12 flex-col">
          <button className="btn-primary w-full" onClick={() => navigate('/')}>
            <i className="fa-solid fa-play"></i> 继续专注
          </button>
          <button className="btn-secondary w-full" onClick={() => navigate('/quick-record')}>
            <i className="fa-solid fa-pause"></i> 临时暂停，稍后继续
          </button>
          <button className="btn-secondary w-full" style={{ color: '#dc2626' }} onClick={() => navigate('/')}>
            <i className="fa-solid fa-xmark"></i> 放弃当前番茄
          </button>
        </div>
      </div>
    </div>
  )
}
