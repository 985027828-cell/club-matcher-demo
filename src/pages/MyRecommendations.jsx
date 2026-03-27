import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import clubs from '../data/clubs'

export default function MyRecommendations() {
  const nav = useNavigate()
  const { state, dispatch } = useApp()
  const { profile, matchedClubs, favorites, registrations, hasCompletedAssessment, assessmentTime } = state

  if (!hasCompletedAssessment) {
    return (
      <div className="page-my empty-state">
        <div className="empty-icon">📋</div>
        <h2>你还没有完成测评</h2>
        <p>完成智能测评后，这里会展示你的画像、推荐结果、收藏和报名记录</p>
        <button className="btn-primary btn-lg" onClick={() => nav('/explore')}>🚀 开始智能匹配</button>
      </div>
    )
  }

  const favClubs = clubs.filter(c => favorites.includes(c.id))
  const regClubs = clubs.filter(c => registrations.includes(c.id))
  const topClubs = matchedClubs.slice(0, 3)

  const timeAgo = assessmentTime ? (() => {
    const diff = Date.now() - new Date(assessmentTime).getTime()
    const mins = Math.floor(diff / 60000)
    if (mins < 1) return '刚刚'
    if (mins < 60) return `${mins} 分钟前`
    return `${Math.floor(mins / 60)} 小时前`
  })() : ''

  return (
    <div className="page-my">
      <div className="my-header">
        <h1>📋 我的推荐中心</h1>
        <p>管理你的社团探索进度</p>
      </div>

      {/* 画像摘要 */}
      <div className="my-profile-summary">
        <div className="mps-left">
          <span className="mps-emoji">{profile.typeEmoji}</span>
          <div>
            <div className="mps-type" style={{ color: profile.typeColor }}>{profile.typeName}</div>
            <div className="mps-time">测评于 {timeAgo}</div>
          </div>
        </div>
        <div className="mps-tags">
          {profile.interestKeywords.slice(0, 3).map((k, i) => <span key={i} className="ptag ptag-purple">{k}</span>)}
          <span className="ptag ptag-green">{profile.timePref.split('（')[0]}</span>
        </div>
        <button className="btn-outline btn-sm" onClick={() => nav('/profile')}>查看完整画像</button>
      </div>

      {/* 数据概览 */}
      <div className="my-stats">
        <div className="ms-item"><div className="ms-num">{matchedClubs.length}</div><div className="ms-label">推荐社团</div></div>
        <div className="ms-item"><div className="ms-num">{matchedClubs.filter(c => c.matchScore >= 80).length}</div><div className="ms-label">高度匹配</div></div>
        <div className="ms-item ms-fav"><div className="ms-num">{favorites.length}</div><div className="ms-label">已收藏</div></div>
        <div className="ms-item ms-reg"><div className="ms-num">{registrations.length}</div><div className="ms-label">已报名</div></div>
      </div>

      {/* 最适合的 3 个社团 */}
      <div className="my-section">
        <div className="my-section-header">
          <h2>🏆 最适合你的社团 TOP 3</h2>
          <button className="btn-outline btn-sm" onClick={() => nav('/results')}>查看全部推荐</button>
        </div>
        <div className="my-top-clubs">
          {topClubs.map((club, i) => (
            <div className="my-club-row" key={club.id} onClick={() => nav(`/club/${club.id}`)}>
              <span className="mcr-rank">#{i + 1}</span>
              <div className="mcr-info">
                <strong>{club.name}</strong>
                <span className="club-cat-tag">{club.category}</span>
              </div>
              <div className="mcr-badges">
                {club.beginnerFriendly && <span className="mini-tag tag-green">零基础友好</span>}
                {club.introvertFriendly && <span className="mini-tag tag-blue">内向友好</span>}
              </div>
              <div className="mcr-score" style={{ color: club.matchScore >= 80 ? '#10b981' : '#f59e0b' }}>
                {club.matchScore}%
              </div>
              <span className="qe-arrow">→</span>
            </div>
          ))}
        </div>
      </div>

      {/* 收藏 */}
      <div className="my-section">
        <h2>❤️ 我的收藏（{favClubs.length}）</h2>
        {favClubs.length === 0 ? (
          <p className="my-empty">暂无收藏，去推荐列表看看吧</p>
        ) : (
          <div className="my-club-list">
            {favClubs.map(club => (
              <div className="my-club-row" key={club.id} onClick={() => nav(`/club/${club.id}`)}>
                <div className="mcr-info"><strong>{club.name}</strong><span className="club-cat-tag">{club.category}</span></div>
                <span className="mini-tag tag-purple">{club.weeklyTimeCost}/周</span>
                <button className="btn-sm btn-faved" onClick={e => { e.stopPropagation(); dispatch({ type: 'TOGGLE_FAV', payload: club.id }) }}>
                  ❤️ 取消收藏
                </button>
                <span className="qe-arrow">→</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 已报名 */}
      <div className="my-section">
        <h2>✅ 已报名（{regClubs.length}）</h2>
        {regClubs.length === 0 ? (
          <p className="my-empty">暂未报名任何社团</p>
        ) : (
          <div className="my-club-list">
            {regClubs.map(club => (
              <div className="my-club-row" key={club.id} onClick={() => nav(`/club/${club.id}`)}>
                <div className="mcr-info"><strong>{club.name}</strong><span className="club-cat-tag">{club.category}</span></div>
                <span className="mini-tag tag-green">已报名 · 等待联系</span>
                <span className="qe-arrow">→</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 推荐策略说明 */}
      <div className="my-strategy-note">
        <h3>📝 当前推荐策略说明</h3>
        <p>根据你的画像「{profile.typeName}」，系统优先推荐：
          {profile.suitableDirections.slice(0, 2).join('、')}类型的社团，
          并{profile.socialPreference === 'low' ? '过滤了高社交压力的选项' : '综合考虑了社交活跃度'}，
          {profile.timeAvailability === 'low' ? '只保留了低时间投入的社团' : '匹配了适当时间投入的社团'}。
        </p>
      </div>

      {/* 操作 */}
      <div className="my-actions">
        <button className="btn-primary btn-lg" onClick={() => nav('/explore')}>🔄 重新测评</button>
        <button className="btn-outline btn-lg" onClick={() => nav('/results')}>🎯 查看全部推荐</button>
        <button className="btn-outline btn-lg" style={{ color: '#ef4444', borderColor: '#fecaca' }}
          onClick={() => { dispatch({ type: 'RESET' }); nav('/') }}>🗑️ 清除所有数据</button>
      </div>
    </div>
  )
}
