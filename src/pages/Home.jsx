import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import clubs from '../data/clubs'

const hotClubs = clubs.slice(0, 6)

const deadlines = [
  { club: '摄影社', date: '4月5日截止', urgent: true },
  { club: '编程社', date: '4月8日截止', urgent: false },
  { club: '街舞社', date: '4月3日截止', urgent: true },
]

const openDays = [
  { club: '辩论社', date: '本周六 14:00', location: '教学楼B301' },
  { club: '桌游社', date: '本周日 15:00', location: '学生活动中心' },
]

export default function Home() {
  const nav = useNavigate()
  const { state } = useApp()
  const { hasCompletedAssessment, profile, matchedClubs, favorites, registrations } = state

  return (
    <div className="page-home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <span className="hero-badge">🎓 2026 秋季招新 · AI 智能匹配</span>
          <h1>找到最适合你的社团</h1>
          <p className="hero-desc">
            告诉 AI 你是谁，它会理解你的兴趣、性格和时间，<br/>
            为你生成专属推荐并解释为什么适合你。
          </p>
          <div className="hero-actions">
            <button className="btn-primary btn-lg" onClick={() => nav('/explore')}>
              🚀 {hasCompletedAssessment ? '重新测评' : '开始智能匹配'}
            </button>
            {hasCompletedAssessment && (
              <button className="btn-outline btn-lg" onClick={() => nav('/my')}>
                📋 查看我的推荐
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 用户状态进度条 */}
      <section className="status-bar">
        <div className="status-item">
          <span className={`status-dot ${hasCompletedAssessment ? 'dot-green' : 'dot-gray'}`} />
          <span>{hasCompletedAssessment ? '✅ 已完成测评' : '⏳ 尚未测评'}</span>
        </div>
        <div className="status-item">
          <span className="status-dot dot-blue" />
          <span>获得 {matchedClubs.length} 个推荐</span>
        </div>
        <div className="status-item">
          <span className="status-dot dot-pink" />
          <span>收藏 {favorites.length} 个社团</span>
        </div>
        <div className="status-item">
          <span className="status-dot dot-green" />
          <span>已报名 {registrations.length} 个</span>
        </div>
        {hasCompletedAssessment && profile && (
          <div className="status-item status-profile-tag">
            {profile.typeEmoji} {profile.typeName}
          </div>
        )}
      </section>

      {/* 特殊用户快捷入口 */}
      <section className="section quick-entry-section">
        <h2 className="section-title">🌟 不知道从哪开始？</h2>
        <p className="section-desc">直接点击你的情况，AI 立刻为你推荐</p>
        <div className="quick-entry-grid">
          {[
            { icon: '🔮', label: '我不知道自己喜欢什么', mode: 'explorer', desc: '从你的大学期望出发，帮你发现兴趣' },
            { icon: '🌿', label: '我比较内向，想低压力参与', mode: 'introvert', desc: '推荐氛围轻松、社交压力低的社团' },
            { icon: '⏰', label: '我时间不多，想轻量参与', mode: 'limited_time', desc: '筛选活动频率低、灵活参与的社团' },
            { icon: '🚀', label: '我希望通过社团提升能力', mode: 'growth', desc: '推荐能带来实质成长的社团' },
            { icon: '🌱', label: '我是零基础新手', mode: 'beginner', desc: '推荐对新手最友好的社团' },
          ].map(item => (
            <div className="quick-entry-card" key={item.mode} onClick={() => nav(`/explore?quick=${item.mode}`)}>
              <span className="qe-icon">{item.icon}</span>
              <div>
                <strong>{item.label}</strong>
                <p>{item.desc}</p>
              </div>
              <span className="qe-arrow">→</span>
            </div>
          ))}
        </div>
      </section>

      {/* 招新动态 */}
      <section className="section">
        <div className="dynamic-grid">
          <div className="dynamic-card">
            <h3>🔥 报名即将截止</h3>
            {deadlines.map((d, i) => (
              <div className={`dynamic-item ${d.urgent ? 'urgent' : ''}`} key={i}>
                <span>{d.club}</span>
                <span className={`deadline-tag ${d.urgent ? 'tag-red' : 'tag-yellow'}`}>{d.date}</span>
              </div>
            ))}
          </div>
          <div className="dynamic-card">
            <h3>📅 本周开放日</h3>
            {openDays.map((d, i) => (
              <div className="dynamic-item" key={i}>
                <span>{d.club}</span>
                <span className="mini-tag tag-blue">{d.date} · {d.location}</span>
              </div>
            ))}
          </div>
          <div className="dynamic-card">
            <h3>📊 本周热门</h3>
            {clubs.sort((a, b) => b.memberCount - a.memberCount).slice(0, 3).map(c => (
              <div className="dynamic-item clickable" key={c.id} onClick={() => nav(`/club/${c.id}`)}>
                <span>{c.name}</span>
                <span className="mini-tag tag-purple">{c.memberCount}人</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 热门社团 */}
      <section className="section">
        <h2 className="section-title">🏫 热门社团一览</h2>
        <p className="section-desc">点击了解详情，或直接开始智能匹配获取个性化推荐</p>
        <div className="hot-clubs-grid">
          {hotClubs.map(club => (
            <div className="hot-club-card" key={club.id} onClick={() => nav(`/club/${club.id}`)}>
              <div className="hc-top">
                <h4>{club.name}</h4>
                <span className="club-cat-tag">{club.category}</span>
              </div>
              <p className="hc-intro">{club.intro.slice(0, 50)}...</p>
              <div className="hc-badges">
                {club.beginnerFriendly && <span className="mini-tag tag-green">🌱 零基础友好</span>}
                {club.introvertFriendly && <span className="mini-tag tag-blue">🌿 内向友好</span>}
                <span className="mini-tag tag-purple">{club.weeklyTimeCost}/周</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <h2>2 分钟测评，找到属于你的社团</h2>
        <p>AI 理解你的兴趣 · 性格 · 时间 · 成长目标，给出最适合的推荐和理由</p>
        <button className="btn-primary btn-lg" onClick={() => nav('/explore')}>
          开始智能匹配 →
        </button>
      </section>
    </div>
  )
}
