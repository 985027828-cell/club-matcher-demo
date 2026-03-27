import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useEffect } from 'react'
import { generateReason, categorizeRecommendations, getDecisionAdvice } from '../utils/ai'
import AIAssistant from '../components/AIAssistant'

function ClubCard({ club, profile, isFav, registered, onFav, onRegister, onDetail }) {
  const reason = generateReason(profile, club)
  const scoreColor = club.matchScore >= 80 ? '#10b981' : club.matchScore >= 60 ? '#f59e0b' : '#94a3b8'
  return (
    <div className="club-card-v2">
      <div className="cc-header">
        <div>
          <h3 className="cc-name">{club.name}</h3>
          <span className="club-cat-tag">{club.category}</span>
        </div>
        <div className="cc-score" style={{ borderColor: scoreColor, color: scoreColor }}>
          {club.matchScore}<small>%</small>
        </div>
      </div>

      <p className="cc-reason">💡 {reason}</p>

      <div className="cc-info-grid">
        <div className="cc-info-item"><span className="cc-label">📅 频率</span><span>{club.activityFrequency}</span></div>
        <div className="cc-info-item"><span className="cc-label">⏱️ 时间</span><span>{club.weeklyTimeCost}/周</span></div>
        <div className="cc-info-item"><span className="cc-label">😌 社交压力</span>
          <span className={club.socialPressureLevel === 'low' ? 'text-green' : club.socialPressureLevel === 'high' ? 'text-red' : 'text-yellow'}>
            {({ low: '低', medium: '中', high: '高' })[club.socialPressureLevel]}
          </span>
        </div>
        <div className="cc-info-item"><span className="cc-label">📋 门槛</span>
          <span>{({ easy: '无门槛', medium: '简单面试', hard: '有选拔' })[club.signupDifficulty]}</span>
        </div>
      </div>

      <div className="cc-badges">
        {club.beginnerFriendly && <span className="mini-tag tag-green">🌱 零基础友好</span>}
        {club.introvertFriendly && <span className="mini-tag tag-blue">🌿 内向友好</span>}
      </div>

      <div className="cc-actions">
        <button className="btn-sm btn-primary" onClick={() => onDetail(club.id)}>查看详情</button>
        <button className={`btn-sm ${isFav ? 'btn-faved' : 'btn-outline'}`} onClick={() => onFav(club.id)}>
          {isFav ? '❤️ 已收藏' : '🤍 收藏'}
        </button>
        <button className={`btn-sm ${registered ? 'btn-registered' : 'btn-accent'}`}
          onClick={() => !registered && onRegister(club.id)} disabled={registered}>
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

  useEffect(() => { if (!profile) nav('/explore') }, [profile, nav])
  if (!profile || matchedClubs.length === 0) return null

  const { bestMatch, canTry, explore } = categorizeRecommendations(matchedClubs)
  const { strategies, tips } = getDecisionAdvice(matchedClubs, profile)

  const handleFav = (id) => dispatch({ type: 'TOGGLE_FAV', payload: id })
  const handleRegister = (id) => { dispatch({ type: 'REGISTER', payload: id }); nav(`/feedback/register/${id}`) }

  const renderSection = (title, icon, list, accent) => {
    if (!list.length) return null
    return (
      <div className="result-section">
        <div className="rs-header" style={{ borderLeftColor: accent }}>
          <span>{icon}</span><h2>{title}</h2>
          <span className="rs-count">{list.length} 个</span>
        </div>
        <div className="clubs-grid-v2">
          {list.map(club => (
            <ClubCard key={club.id} club={club} profile={profile}
              isFav={favorites.includes(club.id)} registered={registrations.includes(club.id)}
              onFav={handleFav} onRegister={handleRegister} onDetail={id => nav(`/club/${id}`)} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="page-results">
      <div className="results-header">
        <div>
          <h1>🎯 你的专属推荐</h1>
          <p>基于画像「{profile.typeEmoji} {profile.typeName}」，从 {matchedClubs.length} 个社团中为你精选</p>
        </div>
        <button className="btn-outline btn-sm" onClick={() => nav('/my')}>📋 我的推荐中心</button>
      </div>

      {/* 推荐策略说明 */}
      <div className="strategy-panel">
        <div className="sp-head">
          <h3>📊 本次推荐策略</h3>
          <p>AI 综合你的兴趣、社交偏好、时间和成长目标，给出以下建议</p>
        </div>
        <div className="strategy-cards-v2">
          {strategies.map((s, i) => (
            <div className="strat-card" key={i} onClick={() => nav(`/club/${s.club.id}`)}>
              <div className="strat-icon">{s.icon}</div>
              <div className="strat-type">{s.type}</div>
              <div className="strat-club">{s.club.name}</div>
              <div className="strat-reason">{s.reason}</div>
            </div>
          ))}
        </div>
        <div className="strategy-tips">
          {tips.map((t, i) => <div key={i} className="strat-tip">💡 {t}</div>)}
        </div>
      </div>

      {renderSection('🏆 最适合你', '🏆', bestMatch, '#6366f1')}
      {renderSection('🔭 可以尝试', '🔭', canTry, '#f59e0b')}
      {renderSection('🌈 探索型推荐', '🌈', explore, '#10b981')}

      <AIAssistant clubs={matchedClubs.slice(0, 4)} />

      <div className="results-footer">
        <button className="btn-outline" onClick={() => nav('/explore')}>🔄 重新测评</button>
        <button className="btn-outline" onClick={() => nav('/my')}>📋 我的推荐中心</button>
        <button className="btn-outline" onClick={() => nav('/')}>🏠 返回首页</button>
      </div>
    </div>
  )
}
