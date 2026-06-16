import { Routes, Route, NavLink, Navigate } from 'react-router-dom'
import { getToken } from './api'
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
import Login from './pages/Login'

// 登录守卫：未登录 → 跳转登录页
function AuthGuard({ children }) {
  const token = getToken()
  if (!token) return <Navigate to="/login" replace />
  return children
}

function AppLayout() {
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
          <Route path="/" element={<AuthGuard><Home /></AuthGuard>} />
          <Route path="/calendar" element={<AuthGuard><Calendar /></AuthGuard>} />
          <Route path="/statistics" element={<AuthGuard><Statistics /></AuthGuard>} />
          <Route path="/profile" element={<AuthGuard><Profile /></AuthGuard>} />
          <Route path="/settings" element={<AuthGuard><Settings /></AuthGuard>} />
          <Route path="/quick-record" element={<AuthGuard><QuickRecord /></AuthGuard>} />
          <Route path="/task-associate" element={<AuthGuard><TaskAssociate /></AuthGuard>} />
          <Route path="/interruption" element={<AuthGuard><Interruption /></AuthGuard>} />
          <Route path="/timeline" element={<AuthGuard><Timeline /></AuthGuard>} />
          <Route path="/report" element={<AuthGuard><Report /></AuthGuard>} />
          <Route path="/tag-management" element={<AuthGuard><TagManagement /></AuthGuard>} />
          <Route path="/goal-setting" element={<AuthGuard><GoalSetting /></AuthGuard>} />
          <Route path="/personalization" element={<AuthGuard><Personalization /></AuthGuard>} />
          <Route path="/data-management" element={<AuthGuard><DataManagement /></AuthGuard>} />
          <Route path="/login" element={<Login />} />
        </Routes>

        <TabBar />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/*" element={<AppLayout />} />
    </Routes>
  )
}

function getCurrentTime() {
  const now = new Date()
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
}

function TabBar() {
  const token = getToken()
  if (!token) return null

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
