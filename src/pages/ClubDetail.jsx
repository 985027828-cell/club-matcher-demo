import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import clubs from '../data/clubs'
import { generateReason, answerQuestion } from '../utils/ai'
import { useState } from 'react'

const questions = [
  '这个社团忙不忙？',
  '适合零基础吗？',
  '我比较内向，适合吗？',
  '我应该报几个社团？',
]

export default function ClubDetail() {
  const { id } = useParams()
  const nav = useNavigate()
  const { state, dispatch } = useApp()
  const club = clubs.find(c => c.id === Number(id))
  const [qaAnswer, setQaAnswer] = useState('')
  const [activeQ, setActiveQ] = useState('')

  if (!club) {
    return (
      <div className="page-detail" style={{ textAlign: 'center', padding: '4rem' }}>
        <h2>社团未找到</h2>
        <button className="btn-primary" onClick={() => nav('/')}>返回首页</button>
      </div>
    )
  }

  const isFav = state.favorites.has(club.id)
  const isRegistered = state.registrations.has(club.id)

  const reason = state.profile ? generateReason(state.profile, club) : null
  const matchScore = state.matchedClubs.find(c => c.id === club.id)?.matchScore

  const handleAsk = (q) => {
    setActiveQ(q)
    setQaAnswer('')
    setTimeout(() => {
      setQaAnswer(answerQuestion(q, club))
    }, 800)
  }

  const pressureLabel = { low: '低', medium: '中等', high: '较高' }
  const difficultyLabel = { easy: '简单，无门槛', medium: '适中，需简单面试', hard: '较难，有选拔' }

  return (
    <div className="page-detail">
      <button className="btn-back" onClick={() => nav(-1)}>← 返回</button>

      <div className="detail-hero">
        <div className="detail-hero-left">
          <h1>{club.name}</h1>
          <div className="detail-meta-tags">
            <span className="dtag">{club.category}</span>
            {club.tags.map(t => <span key={t} className="dtag dtag-light">{t}</span>)}
          </div>
          <p className="detail-intro">{club.intro}</p>
          <div className="detail-quick-info">
            <div><strong>📅 活动频率</strong><span>{club.activityFrequency}</span></div>
            <div><strong>⏱️ 每周时间</strong><span>{club.weeklyTimeCost}</span></div>
            <div><strong>👥 成员数</strong><span>{club.memberCount}人</span></div>
            <div><strong>📆 创立时间</strong><span>{club.established}</span></div>
          </div>
        </div>
        {matchScore && (
          <div className="detail-score-box">
            <div className="detail-score">{matchScore}%</div>
            <span>匹配度</span>
          </div>
        )}
      </div>

      <div className="detail-grid">
        {/* 社团特色 */}
        <div className="detail-card">
          <h3>✨ 社团特色</h3>
          <ul>{club.features.map((f, i) => <li key={i}>{f}</li>)}</ul>
        </div>

        {/* 适合标签 */}
        <div className="detail-card">
          <h3>🏷️ 适合人群</h3>
          <div className="detail-badge-list">
            {club.beginnerFriendly && <span className="mini-tag tag-green">🌱 零基础友好</span>}
            {club.introvertFriendly && <span className="mini-tag tag-blue">🌿 内向友好</span>}
            <span className={`mini-tag ${club.socialPressureLevel === 'low' ? 'tag-green' : club.socialPressureLevel === 'high' ? 'tag-red' : 'tag-yellow'}`}>
              社交压力：{pressureLabel[club.socialPressureLevel]}
            </span>
            <span className="mini-tag tag-purple">
              报名难度：{difficultyLabel[club.signupDifficulty]}
            </span>
          </div>
          <div className="suitable-list">
            {club.suitableFor.map((s, i) => <span key={i} className="suitable-tag">{s}</span>)}
          </div>
        </div>

        {/* 成长目标 */}
        <div className="detail-card">
          <h3>📈 能力成长</h3>
          <div className="growth-tags">
            {club.growthGoals.map((g, i) => <span key={i} className="ptag ptag-green">{g}</span>)}
          </div>
        </div>

        {/* 社团氛围 */}
        <div className="detail-card">
          <h3>🌈 社团氛围</h3>
          <p>{club.atmosphere}</p>
        </div>

        {/* 历届活动 */}
        <div className="detail-card detail-card-wide">
          <h3>🎪 精彩活动</h3>
          <div className="sample-activities">
            {club.sampleActivities.map((a, i) => (
              <div className="activity-item" key={i}>
                <div className="activity-icon">🎯</div>
                <span>{a}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI 推荐理由 */}
      {reason && (
        <div className="why-recommend">
          <h3>🧠 为什么推荐你加入这个社团？</h3>
          <p>{reason}</p>
        </div>
      )}

      {/* AI 问答 */}
      <div className="detail-qa">
        <h3>🤖 AI 快问快答</h3>
        <div className="qa-buttons">
          {questions.map(q => (
            <button
              key={q}
              className={`qa-btn ${activeQ === q ? 'qa-btn-active' : ''}`}
              onClick={() => handleAsk(q)}
            >
              {q}
            </button>
          ))}
        </div>
        {activeQ && (
          <div className="qa-answer">
            {qaAnswer ? (
              <p>🤖 {qaAnswer}</p>
            ) : (
              <p className="qa-loading">AI 正在思考...</p>
            )}
          </div>
        )}
      </div>

      {/* 操作按钮 */}
      <div className="detail-actions">
        <button
          className={`btn-lg ${isRegistered ? 'btn-registered' : 'btn-primary'}`}
          onClick={() => {
            if (!isRegistered) {
              dispatch({ type: 'REGISTER', payload: club.id })
              nav(`/feedback/register/${club.id}`)
            }
          }}
          disabled={isRegistered}
        >
          {isRegistered ? '✅ 已报名' : '📝 立即报名'}
        </button>
        <button
          className={`btn-lg ${isFav ? 'btn-faved' : 'btn-outline'}`}
          onClick={() => {
            dispatch({ type: 'TOGGLE_FAV', payload: club.id })
            if (!isFav) nav(`/feedback/fav/${club.id}`)
          }}
        >
          {isFav ? '❤️ 已收藏' : '🤍 收藏'}
        </button>
      </div>
    </div>
  )
}
