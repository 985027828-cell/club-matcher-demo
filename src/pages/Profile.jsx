import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useEffect } from 'react'

export default function Profile() {
  const nav = useNavigate()
  const { state } = useApp()
  const { profile, matchedClubs } = state

  useEffect(() => { if (!profile) nav('/explore') }, [profile, nav])
  if (!profile) return null

  return (
    <div className="page-profile">
      {/* Header */}
      <div className="profile-hero">
        <div className="profile-emoji-lg">{profile.typeEmoji}</div>
        <h1>AI 已读懂你</h1>
        <p className="profile-type-label">你的社团探索风格</p>
        <div className="profile-type-badge" style={{ background: profile.typeColor }}>
          {profile.typeName}
        </div>
      </div>

      {/* Summary */}
      <div className="profile-summary-box">
        <div className="psb-icon">🧠</div>
        <div>
          <strong>平台对你的理解</strong>
          <p>{profile.summary}</p>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="profile-grid">
        <div className="pcard">
          <h3>🎨 兴趣关键词</h3>
          <div className="ptag-list">
            {profile.interestKeywords.map((k, i) => <span key={i} className="ptag ptag-purple">{k}</span>)}
          </div>
        </div>

        <div className="pcard">
          <h3>📈 成长目标</h3>
          <div className="ptag-list">
            {profile.growthGoals.map((g, i) => <span key={i} className="ptag ptag-green">{g}</span>)}
          </div>
        </div>

        <div className="pcard">
          <h3>👤 社交偏好</h3>
          <p className="pcard-value">{profile.socialLabel}</p>
        </div>

        <div className="pcard">
          <h3>⏰ 时间投入偏好</h3>
          <p className="pcard-value">{profile.timePref}</p>
        </div>

        <div className="pcard">
          <h3>✅ 适合的社团方向</h3>
          <div className="ptag-list">
            {profile.suitableDirections.map((d, i) => <span key={i} className="ptag ptag-blue">{d}</span>)}
          </div>
        </div>

        <div className="pcard pcard-warn">
          <h3>⚠️ 不建议优先选择的方向</h3>
          <div className="ptag-list">
            {profile.avoidDirections.map((d, i) => <span key={i} className="ptag ptag-gray">{d}</span>)}
          </div>
        </div>
      </div>

      {/* Life Goals */}
      {profile.lifeGoals.length > 0 && (
        <div className="profile-goals-bar">
          <span>🎓 大学期望：</span>
          {profile.lifeGoals.map((g, i) => <span key={i} className="ptag ptag-orange">{g}</span>)}
        </div>
      )}

      {/* Result preview */}
      <div className="profile-preview">
        <div className="pp-text">
          <h3>🎯 已为你匹配 {matchedClubs.length} 个社团</h3>
          <p>包含 {matchedClubs.filter(c => c.matchScore >= 80).length} 个高度匹配、
            {matchedClubs.filter(c => c.matchScore >= 60 && c.matchScore < 80).length} 个可以尝试的推荐</p>
        </div>
        <button className="btn-primary btn-lg" onClick={() => nav('/results')}>
          查看我的专属推荐 →
        </button>
      </div>

      <div className="profile-actions">
        <button className="btn-outline" onClick={() => nav('/explore')}>🔄 重新测评</button>
      </div>
    </div>
  )
}
