import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useEffect } from 'react'
import { generateReason, categorizeRecommendations, getDecisionAdvice } from '../utils/ai'
import AIAssistant from '../components/AIAssistant'

function ClubCard({ club, profile, isFav, onFav, onRegister, onDetail, registered }) {
  const reason = generateReason(profile, club)
  return (
    <div className="club-card">
      <div className="club-card-header">
        <div className="club-card-info">
          <h3>{club.name}</h3>
          <span className="club-cat-tag">{club.category}</span>
        </div>
        <div className="match-score">
          <div className="score-circle">
            <svg viewBox="0 0 36 36" className="score-svg">
              <path className="score-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path className="score-fill" strokeDasharray={`${club.matchScore}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
            <span className="score-text">{club.matchScore}%</span>
          </div>
        </div>
      </div>

      <p className="club-reason">💡 {reason}</p>

      <div className="club-meta">
        <span>📅 {club.activityFrequency}</span>
        <span>⏱️ {club.weeklyTimeCost}/周</span>
      </div>

      <div className="club-badges">
        {club.beginnerFriendly && <span className="mini-tag tag-green">🌱 零基础友好</span>}
        {club.introvertFriendly && <span className="mini-tag tag-blue">🌿 内向友好</span>}
        {club.socialPressureLevel === 'low' && <span className="mini-tag tag-purple">😌 低社交压力</span>}
      </div>

      <div className="club-card-actions">
        <button className="btn-sm btn-primary" onClick={() => onDetail(club.id)}>查看详情</button>
        <button className={`btn-sm ${isFav ? 'btn-faved' : 'btn-outline'}`} onClick={() => onFav(club.id)}>
          {isFav ? '❤️ 已收藏' : '🤍 收藏'}
        </button>
        <button
          className={`btn-sm ${registered ? 'btn-registered' : 'btn-accent'}`}
          onClick={() => !registered && onRegister(club.id)}
          disabled={registered}
        >
          {registered ? '✅ 已报名' : '📝 报名'}
        </button>
      </div>
    </div>
  )
}

export default function Results() {
  const nav = useNavigate()
  const { state, dispatch } = useApp()
  const { profile, matchedClubs, favorites, registrations } = state

  useEffect(() => {
    if (!profile) nav('/explore')
  }, [profile, nav])

  if (!profile || matchedClubs.length === 0) return null

  const { bestMatch, canTry, explore } = categorizeRecommendations(matchedClubs)
  const { strategies, tips } = getDecisionAdvice(matchedClubs, profile)

  const handleFav = (id) => dispatch({ type: 'TOGGLE_FAV', payload: id })
  const handleRegister = (id) => {
    dispatch({ type: 'REGISTER', payload: id })
    nav(`/feedback/register/${id}`)
  }
  const handleDetail = (id) => nav(`/club/${id}`)

  const renderSection = (title, icon, clubList, color) => {
    if (!clubList.length) return null
    return (
      <div className="result-section">
        <div className="result-section-header" style={{ borderLeftColor: color }}>
          <span className="result-icon">{icon}</span>
          <h2>{title}</h2>
        </div>
        <div className="clubs-grid">
          {clubList.map(club => (
            <ClubCard
              key={club.id}
              club={club}
              profile={profile}
              isFav={favorites.has(club.id)}
              registered={registrations.has(club.id)}
              onFav={handleFav}
              onRegister={handleRegister}
              onDetail={handleDetail}
            />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="page-results">
      <div className="results-header">
        <h1>🎯 你的专属推荐</h1>
        <p>基于你的画像「{profile.style}」，AI 从 {matchedClubs.length} 个社团中为你精选</p>
      </div>

      {/* 报名策略建议 */}
      <div className="advice-panel">
        <h3>📊 AI 报名策略建议</h3>
        <div className="strategy-cards">
          {strategies.map((s, i) => (
            <div className="strategy-card" key={i}>
              <span className="strategy-icon">{s.icon}</span>
              <strong>{s.type}</strong>
              <p className="strategy-club">{s.club}</p>
              <p className="strategy-reason">{s.reason}</p>
            </div>
          ))}
        </div>
        <div className="advice-tips">
          {tips.map((t, i) => (
            <div className="advice-tip" key={i}>💡 {t}</div>
          ))}
        </div>
      </div>

      {renderSection('最适合你', '🏆', bestMatch, '#6366f1')}
      {renderSection('可以尝试', '🔭', canTry, '#f59e0b')}
      {renderSection('探索型推荐', '🌈', explore, '#10b981')}

      {/* AI 问答助手 */}
      <AIAssistant clubs={matchedClubs.slice(0, 3)} />

      <div className="results-footer">
        <button className="btn-outline" onClick={() => nav('/explore')}>🔄 重新匹配</button>
        <button className="btn-outline" onClick={() => nav('/')}>🏠 返回首页</button>
      </div>
    </div>
  )
}
