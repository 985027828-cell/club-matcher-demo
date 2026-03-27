import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import clubs from '../data/clubs'
import { generateReason, answerQuestion } from '../utils/ai'
import { useState } from 'react'

const questions = ['这个社团忙不忙？', '适合零基础吗？', '我比较内向，适合吗？', '我应该报几个社团？']
const pressureLabel = { low: '低', medium: '中等', high: '较高' }
const diffLabel = { easy: '简单，无门槛', medium: '适中，需简单面试', hard: '较难，有选拔' }

export default function ClubDetail() {
  const { id } = useParams()
  const nav = useNavigate()
  const { state, dispatch } = useApp()
  const club = clubs.find(c => c.id === Number(id))
  const [qaAnswer, setQaAnswer] = useState('')
  const [activeQ, setActiveQ] = useState('')
  const [thinking, setThinking] = useState(false)

  if (!club) return <div style={{ textAlign: 'center', padding: '4rem' }}><h2>社团未找到</h2></div>

  const isFav = state.favorites.includes(club.id)
  const isRegistered = state.registrations.includes(club.id)
  const reason = state.profile ? generateReason(state.profile, club) : null
  const matchScore = state.matchedClubs.find(c => c.id === club.id)?.matchScore

  const relatedClubs = clubs
    .filter(c => c.id !== club.id && (c.category === club.category || c.tags.some(t => club.tags.includes(t))))
    .slice(0, 3)

  const handleAsk = (q) => {
    setActiveQ(q); setQaAnswer(''); setThinking(true)
    setTimeout(() => { setQaAnswer(answerQuestion(q, club)); setThinking(false) }, 1000)
  }

  return (
    <div className="page-detail">
      <button className="btn-back" onClick={() => nav(-1)}>← 返回</button>

      {/* Hero */}
      <div className="detail-hero-v2">
        <div className="dh-main">
          <h1>{club.name}</h1>
          <div className="dh-tags">
            <span className="dtag">{club.category}</span>
            {club.tags.map(t => <span key={t} className="dtag dtag-light">{t}</span>)}
            {club.beginnerFriendly && <span className="mini-tag tag-green">🌱 零基础友好</span>}
            {club.introvertFriendly && <span className="mini-tag tag-blue">🌿 内向友好</span>}
          </div>
          <p className="dh-intro">{club.intro}</p>
        </div>
        {matchScore && (
          <div className="dh-score" style={{ borderColor: matchScore >= 80 ? '#10b981' : matchScore >= 60 ? '#f59e0b' : '#94a3b8' }}>
            <div className="dhs-num">{matchScore}%</div>
            <div className="dhs-label">匹配度</div>
          </div>
        )}
      </div>

      {/* Quick Info */}
      <div className="detail-quick-grid">
        <div className="dq-item"><span className="dq-label">📅 活动频率</span><strong>{club.activityFrequency}</strong></div>
        <div className="dq-item"><span className="dq-label">⏱️ 每周时间</span><strong>{club.weeklyTimeCost}</strong></div>
        <div className="dq-item"><span className="dq-label">👥 成员</span><strong>{club.memberCount}人</strong></div>
        <div className="dq-item"><span className="dq-label">📆 创立</span><strong>{club.established}</strong></div>
        <div className="dq-item"><span className="dq-label">😌 社交压力</span>
          <strong className={club.socialPressureLevel === 'low' ? 'text-green' : club.socialPressureLevel === 'high' ? 'text-red' : 'text-yellow'}>
            {pressureLabel[club.socialPressureLevel]}
          </strong>
        </div>
        <div className="dq-item"><span className="dq-label">📋 招新门槛</span><strong>{diffLabel[club.signupDifficulty]}</strong></div>
      </div>

      <div className="detail-body-grid">
        <div className="db-card"><h3>✨ 社团特色</h3><ul>{club.features.map((f, i) => <li key={i}>{f}</li>)}</ul></div>
        <div className="db-card"><h3>📈 能力成长</h3><div className="ptag-list">{club.growthGoals.map((g, i) => <span key={i} className="ptag ptag-green">{g}</span>)}</div></div>
        <div className="db-card"><h3>🌈 社团氛围</h3><p>{club.atmosphere}</p></div>
        <div className="db-card"><h3>🏷️ 适合人群</h3><div className="ptag-list">{club.suitableFor.map((s, i) => <span key={i} className="ptag ptag-purple">{s}</span>)}</div></div>
      </div>

      {/* 活动案例 */}
      <div className="db-card db-wide">
        <h3>🎪 精彩活动案例</h3>
        <div className="activity-grid">
          {club.sampleActivities.map((a, i) => (
            <div className="activity-chip" key={i}>🎯 {a}</div>
          ))}
        </div>
      </div>

      {/* 为什么推荐 */}
      {reason && (
        <div className="why-box">
          <h3>🧠 为什么推荐你加入这个社团？</h3>
          <p>{reason}</p>
        </div>
      )}

      {/* AI 问答 */}
      <div className="qa-section">
        <h3>🤖 AI 快问快答</h3>
        <div className="qa-btns">
          {questions.map(q => (
            <button key={q} className={`qa-btn ${activeQ === q ? 'qa-btn-active' : ''}`} onClick={() => handleAsk(q)}>{q}</button>
          ))}
        </div>
        {(thinking || qaAnswer) && (
          <div className="qa-answer-box">
            <span className="qa-avatar">🤖</span>
            <div>{thinking ? <span className="qa-thinking">AI 正在思考<span className="dots">...</span></span> : <p>{qaAnswer}</p>}</div>
          </div>
        )}
      </div>

      {/* 相关推荐 */}
      {relatedClubs.length > 0 && (
        <div className="related-section">
          <h3>🔗 相似社团推荐</h3>
          <div className="related-grid">
            {relatedClubs.map(rc => (
              <div className="related-card" key={rc.id} onClick={() => nav(`/club/${rc.id}`)}>
                <strong>{rc.name}</strong>
                <span className="club-cat-tag">{rc.category}</span>
                <p>{rc.intro.slice(0, 40)}...</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="detail-bottom-actions">
        <button className={`btn-lg ${isRegistered ? 'btn-registered' : 'btn-primary'}`}
          disabled={isRegistered}
          onClick={() => { dispatch({ type: 'REGISTER', payload: club.id }); nav(`/feedback/register/${club.id}`) }}>
          {isRegistered ? '✅ 已报名' : '📝 立即报名'}
        </button>
        <button className={`btn-lg ${isFav ? 'btn-faved' : 'btn-outline'}`}
          onClick={() => { dispatch({ type: 'TOGGLE_FAV', payload: club.id }); if (!isFav) nav(`/feedback/fav/${club.id}`) }}>
          {isFav ? '❤️ 已收藏' : '🤍 收藏'}
        </button>
      </div>
    </div>
  )
}
