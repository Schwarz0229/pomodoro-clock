import { useNavigate } from 'react-router-dom'

export default function Timeline() {
  const navigate = useNavigate()

  const records = [
    { time: '14:30', title: '完成项目报告', duration: '25分钟', tag: '工作', tagCls: 'tag-red' },
    { time: '13:55', title: '学习React框架', duration: '25分钟', tag: '学习', tagCls: 'tag-blue' },
    { time: '13:20', title: '阅读技术文档', duration: '25分钟', tag: '阅读', tagCls: 'tag-green' },
    { time: '12:45', title: '编写周报', duration: '25分钟', tag: '工作', tagCls: 'tag-red' },
    { time: '12:10', title: '市场竞品分析', duration: '25分钟', tag: '工作', tagCls: 'tag-red' },
    { time: '11:30', title: '学习TypeScript', duration: '25分钟', tag: '学习', tagCls: 'tag-blue' },
  ]

  return (
    <div className="page">
      <div className="flex-between mb-24">
        <button className="btn-icon" onClick={() => navigate('/')}>
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h1 className="text-xl font-bold">时间线</h1>
        <div className="w-14"></div>
      </div>

      <div className="tab-filter mb-20">
        <button className="tab-filter-item active">全部</button>
        <button className="tab-filter-item">今日</button>
        <button className="tab-filter-item">本周</button>
      </div>

      {records.map((r, i) => (
        <div key={i} className="timeline-item">
          <div>
            <div className="timeline-dot"></div>
            {i < records.length - 1 && <div style={{ width: 2, height: 40, background: '#e5e7eb', marginLeft: 6 }}></div>}
          </div>
          <div className="timeline-content">
            <div className="text-xs text-muted mb-4">{r.time}</div>
            <div className="font-semibold">{r.title}</div>
            <div className="flex-between mt-4">
              <span className="text-sm text-muted">{r.duration}</span>
              <span className={`tag ${r.tagCls}`}>{r.tag}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
