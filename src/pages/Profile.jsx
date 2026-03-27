import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useEffect } from 'react'

export default function Profile() {
  const nav = useNavigate()
  const { state } = useApp()
  const { profile } = state

  useEffect(() => {
    if (!profile) nav('/explore')
  }, [profile, nav])

  if (!profile) return null

  const styleEmoji = {
    '探索发现型': '🔭',
    '安静内敛型': '🌿',
    '效率优先型': '⚡',
    '勇敢尝试型': '🌱',
    '成长驱动型': '🚀',
    '均衡发展型': '⚖️',
  }

  return (
    <div className="page-profile">
      <div className="profile-header">
        <div className="profile-emoji">{styleEmoji[profile.style] || '🎯'}</div>
        <h1>AI 已读懂你</h1>
        <p className="profile-style-label">你的社团探索风格</p>
        <div className="profile-style-badge">{profile.style}</div>
      </div>

      <div className="profile-summary-box">
        <p>{profile.summary}</p>
      </div>

      <div className="profile-cards">
        <div className="profile-card">
          <h3>🎨 兴趣关键词</h3>
          <div className="profile-tags">
            {profile.interestKeywords.map((k, i) => (
              <span key={i} className="ptag ptag-purple">{k}</span>
            ))}
          </div>
        </div>

        <div className="profile-card">
          <h3>📈 成长目标</h3>
          <div className="profile-tags">
            {profile.growthGoals.map((g, i) => (
              <span key={i} className="ptag ptag-green">{g}</span>
            ))}
          </div>
        </div>

        <div className="profile-card">
          <h3>⏰ 时间投入</h3>
          <p className="profile-value">{profile.timePref}</p>
        </div>

        <div className="profile-card">
          <h3>🏷️ 适合的社团类型</h3>
          <div className="profile-tags">
            {profile.clubTypes.map((t, i) => (
              <span key={i} className="ptag ptag-orange">{t}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="profile-actions">
        <button className="btn-primary btn-lg" onClick={() => nav('/results')}>
          🎯 查看我的专属推荐 →
        </button>
        <button className="btn-outline" onClick={() => nav('/explore')}>
          重新填写
        </button>
      </div>
    </div>
  )
}
