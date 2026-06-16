import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import Calendar from './pages/Calendar'
import Statistics from './pages/Statistics'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
import QuickRecord from './pages/QuickRecord'
import TaskAssociate from './pages/TaskAssociate'
import Interruption from './pages/Interruption'
import Timeline from './pages/Timeline'
import Report from './pages/Report'
import TagManagement from './pages/TagManagement'
import GoalSetting from './pages/GoalSetting'
import Personalization from './pages/Personalization'
import DataManagement from './pages/DataManagement'

export default function App() {
  return (
    <div className="page-container">
      <div className="status-bar">
        <span className="status-bar-left">{getCurrentTime()}</span>
        <div className="status-bar-right">
          <i className="fa-solid fa-signal"></i>
          <i className="fa-solid fa-wifi"></i>
          <i className="fa-solid fa-battery-full"></i>
        </div>
      </div>

      <div className="app-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/statistics" element={<Statistics />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/quick-record" element={<QuickRecord />} />
          <Route path="/task-associate" element={<TaskAssociate />} />
          <Route path="/interruption" element={<Interruption />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/report" element={<Report />} />
          <Route path="/tag-management" element={<TagManagement />} />
          <Route path="/goal-setting" element={<GoalSetting />} />
          <Route path="/personalization" element={<Personalization />} />
          <Route path="/data-management" element={<DataManagement />} />
        </Routes>

        <TabBar />
      </div>
    </div>
  )
}

function getCurrentTime() {
  const now = new Date()
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
}

function TabBar() {
  return (
    <nav className="tab-bar">
      <TabItem to="/" icon="fa-clock" label="番茄钟" />
      <TabItem to="/calendar" icon="fa-calendar" label="日历" />
      <TabItem to="/statistics" icon="fa-bar-chart" label="统计" />
      <TabItem to="/profile" icon="fa-user" label="我的" />
    </nav>
  )
}

function TabItem({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) => `tab-item${isActive ? ' active' : ''}`}
    >
      <i className={`fa-solid ${icon}`}></i>
      <span>{label}</span>
    </NavLink>
  )
}
