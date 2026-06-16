import { useNavigate } from 'react-router-dom'
import { useTimer } from '../useTimer'

export default function Home() {
  const navigate = useNavigate()
  const timer = useTimer()

  const TAGS = [
    { key: 'work', label: '工作', className: 'tag-red' },
    { key: 'shortBreak', label: '短休息', className: 'tag-green' },
    { key: 'longBreak', label: '长休息', className: 'tag-blue' },
  ]

  const dailyGoal = 8
  const todayComplete = timer.mode === 'work' ? timer.sessionCount : 3
  const pct = Math.min((todayComplete / dailyGoal) * 100, 100)

  return (
    <div className="page">
      {/* 顶部图标按钮 */}
      <div className="flex-between mb-32">
        <div className="flex-center gap-16">
          <button className="btn-icon" onClick={() => navigate('/calendar')}>
            <i className="fa-solid fa-calendar"></i>
          </button>
          <button className="btn-icon" onClick={() => navigate('/statistics')}>
            <i className="fa-solid fa-bar-chart"></i>
          </button>
          <button className="btn-icon" onClick={() => navigate('/timeline')}>
            <i className="fa-solid fa-timeline"></i>
          </button>
        </div>
        <div className="flex-center gap-12">
          <button className="btn-icon" onClick={() => navigate('/settings')}>
            <i className="fa-solid fa-gear"></i>
          </button>
          <button className="btn-icon" onClick={() => navigate('/profile')}>
            <i className="fa-solid fa-user"></i>
          </button>
        </div>
      </div>

      {/* 圆形进度环 + 计时器 */}
      <div className="flex-center" style={{ padding: '30px 0' }}>
        <div className="progress-ring">
          <svg className="progress-ring-circle" width="250" height="250">
            <circle className="progress-ring-bg" cx="125" cy="125" r="110"></circle>
            <circle
              className="progress-ring-progress"
              cx="125" cy="125" r="110"
              style={{
                stroke: '#ef4444',
                strokeDasharray: timer.CYCLE,
                strokeDashoffset: timer.strokeDashoffset,
              }}
            ></circle>
          </svg>
          <div className="progress-ring-inner">
            <div className="text-4xl font-bold text-primary">{timer.display}</div>
            <div className="text-lg text-secondary mt-4 font-medium">{timer.statusText}</div>
          </div>
        </div>
      </div>

      {/* 今日完成 + 模式切换 */}
      <div className="text-center mt-12">
        <div className="text-sm text-muted">今日完成</div>
        <div className="text-xl font-bold text-primary mt-2">
          {todayComplete} <span className="text-sm font-normal text-secondary">/ {dailyGoal} 番茄</span>
        </div>
        <div className="progress-bar-bg w-32 mx-auto mt-4">
          <div className="progress-bar-fill" style={{ width: `${pct}%` }}></div>
        </div>

        <div className="flex-center gap-8 mt-16" style={{ flexWrap: 'wrap' }}>
          {TAGS.map((t) => (
            <button
              key={t.key}
              className={`tag ${t.className}${timer.mode === t.key ? ' active' : ''}`}
              onClick={() => timer.switchMode(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 控制按钮 */}
      <div className="flex-center gap-28 mt-32">
        <button className="btn-secondary" onClick={timer.reset}>
          <i className="fa-solid fa-rotate-left"></i>
        </button>
        <button className="btn-primary" onClick={timer.isRunning ? timer.pause : timer.start}>
          <i className={`fa-solid fa-${timer.isRunning ? 'pause' : 'play'}`}></i>
          <span>{timer.isRunning ? '暂停' : '开始'}</span>
        </button>
        <button className="btn-secondary" onClick={() => navigate('/task-associate')}>
          <i className="fa-solid fa-list-check"></i>
        </button>
      </div>

      {/* 当前任务卡片 */}
      <div className="card mt-24">
        <div className="flex-between">
          <div>
            <div className="text-sm text-muted">当前任务</div>
            <div className="text-lg font-semibold mt-1">完成项目报告</div>
          </div>
          <span className="tag tag-red">工作</span>
        </div>
        <div className="mt-12">
          <div className="flex-between text-sm mb-4">
            <span className="text-muted">任务进度</span>
            <span className="text-primary font-medium">3/5 番茄</span>
          </div>
          <div className="progress-bar-bg" style={{ height: 10 }}>
            <div className="progress-bar-fill" style={{ width: '60%' }}></div>
          </div>
        </div>
      </div>

      {/* 连续专注卡片 */}
      <div className="card mt-16">
        <div className="flex-between">
          <div className="flex-center gap-12">
            <div className="w-10 h-10 rounded-xl bg-red-50 flex-center">
              <i className="fa-solid fa-fire text-primary"></i>
            </div>
            <div>
              <div className="text-sm text-muted">连续专注</div>
              <div className="text-lg font-semibold">3 天</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-muted">本周目标</div>
            <div className="text-lg font-semibold">8/12 番茄</div>
          </div>
        </div>
      </div>

      {/* 快速记录 FAB */}
      <button className="fab-button btn-primary" onClick={() => navigate('/quick-record')} style={{
        position: 'absolute',
        right: 24,
        bottom: 100,
        width: 56,
        height: 56,
        borderRadius: '50%',
        padding: 0,
        justifyContent: 'center',
        fontSize: 24,
        boxShadow: '0 6px 20px rgba(239, 68, 68, 0.45)',
        zIndex: 99,
      }}>
        <i className="fa-solid fa-plus"></i>
      </button>
    </div>
  )
}
