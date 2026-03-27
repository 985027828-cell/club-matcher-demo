import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Profile from './pages/Profile'
import Results from './pages/Results'
import ClubDetail from './pages/ClubDetail'
import Feedback from './pages/Feedback'

export default function App() {
  const nav = useNavigate()
  const loc = useLocation()
  const isHome = loc.pathname === '/'

  return (
    <div className="app-container">
      <nav className="app-nav">
        <div className="nav-inner">
          <div className="nav-logo" onClick={() => nav('/')}>
            🎯 社团智能匹配
          </div>
          <div className="nav-links">
            <button onClick={() => nav('/')}>首页</button>
            <button onClick={() => nav('/explore')}>开始匹配</button>
            <button onClick={() => nav('/results')}>我的推荐</button>
          </div>
        </div>
      </nav>

      <div className={isHome ? '' : 'page-wrapper'}>
        <Routes>
          <Route path="/" element={<div className="page-wrapper"><Home /></div>} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/results" element={<Results />} />
          <Route path="/club/:id" element={<ClubDetail />} />
          <Route path="/feedback/:type/:id" element={<Feedback />} />
        </Routes>
      </div>
    </div>
  )
}
