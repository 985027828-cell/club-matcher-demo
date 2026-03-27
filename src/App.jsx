import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { useApp } from './context/AppContext'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Profile from './pages/Profile'
import Results from './pages/Results'
import ClubDetail from './pages/ClubDetail'
import Feedback from './pages/Feedback'
import MyRecommendations from './pages/MyRecommendations'

export default function App() {
  const nav = useNavigate()
  const loc = useLocation()
  const { state } = useApp()

  const isActive = (path) => loc.pathname === path ? 'nav-active' : ''

  return (
    <div className="app-container">
      <nav className="app-nav">
        <div className="nav-inner">
          <div className="nav-logo" onClick={() => nav('/')}>🎯 社团智能匹配</div>
          <div className="nav-links">
            <button className={isActive('/')} onClick={() => nav('/')}>首页</button>
            <button className={isActive('/explore')} onClick={() => nav('/explore')}>开始匹配</button>
            <button className={isActive('/results')} onClick={() => nav('/results')}>推荐结果</button>
            <button className={`${isActive('/my')} nav-my-btn`} onClick={() => nav('/my')}>
              📋 我的
              {(state.favorites.length > 0 || state.registrations.length > 0) && (
                <span className="nav-badge">{state.favorites.length + state.registrations.length}</span>
              )}
            </button>
          </div>
        </div>
      </nav>

      <div className="page-wrapper">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/results" element={<Results />} />
          <Route path="/club/:id" element={<ClubDetail />} />
          <Route path="/feedback/:type/:id" element={<Feedback />} />
          <Route path="/my" element={<MyRecommendations />} />
        </Routes>
      </div>
    </div>
  )
}
