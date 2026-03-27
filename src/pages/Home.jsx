import { useNavigate } from 'react-router-dom'
import clubs from '../data/clubs'

const features = [
  { icon: '🧠', title: 'AI 兴趣分析', desc: '通过问卷或自然语言，智能理解你的偏好' },
  { icon: '🎯', title: '个性化推荐', desc: '基于多维画像，精准匹配最适合你的社团' },
  { icon: '💡', title: '推荐理由解释', desc: '每个推荐都有 AI 生成的个性化解读' },
  { icon: '⚡', title: '快速报名决策', desc: '策略建议 + 一键报名，告别选择困难' },
]

const hotClubs = clubs.slice(0, 6)

export default function Home() {
  const nav = useNavigate()
  return (
    <div className="page-home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <span className="hero-badge">AI 驱动 · 2026 秋季招新</span>
          <h1>找到最适合你的社团</h1>
          <p className="hero-desc">
            不再盲目翻社团列表 —— 告诉 AI 你是谁，<br />
            我们帮你找到最匹配的社团，并解释为什么适合你。
          </p>
          <div className="hero-actions">
            <button className="btn-primary btn-lg" onClick={() => nav('/explore')}>
              🚀 开始智能匹配
            </button>
            <button className="btn-outline btn-lg" onClick={() => nav('/explore?mode=browse')}>
              📋 浏览热门社团
            </button>
          </div>
          <div className="hero-stats">
            <div><strong>{clubs.length}</strong><span>个社团</span></div>
            <div><strong>6</strong><span>大类型</span></div>
            <div><strong>AI</strong><span>智能匹配</span></div>
            <div><strong>100%</strong><span>免费</span></div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <h2 className="section-title">为什么选择智能匹配？</h2>
        <p className="section-desc">我们不只是社团列表，而是懂你的 AI 社团顾问</p>
        <div className="feature-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="section section-alt">
        <h2 className="section-title">如何使用？</h2>
        <div className="steps-row">
          {[
            { num: '1', title: '告诉我们你是谁', desc: '回答几个简单问题，或直接用自然语言描述' },
            { num: '2', title: 'AI 生成你的画像', desc: '系统理解你的兴趣、性格和需求' },
            { num: '3', title: '获取专属推荐', desc: '收到个性化社团推荐和推荐理由' },
            { num: '4', title: '做出决策', desc: '一键报名、收藏，或向 AI 提问' },
          ].map((s, i) => (
            <div className="step-card" key={i}>
              <div className="step-num">{s.num}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Hot Clubs Preview */}
      <section className="section">
        <h2 className="section-title">热门社团一览</h2>
        <p className="section-desc">想先逛逛？看看今年最受欢迎的社团</p>
        <div className="hot-clubs-grid">
          {hotClubs.map(club => (
            <div className="hot-club-card" key={club.id} onClick={() => nav(`/club/${club.id}`)}>
              <div className="hot-club-icon">
                {club.category === '艺术创作' ? '📸' :
                 club.category === '思维表达' ? '🎙️' :
                 club.category === '公益服务' ? '🤝' :
                 club.category === '商业实践' ? '💼' :
                 club.category === '科技创造' ? '💻' :
                 club.category === '运动艺术' ? '💃' : '🎯'}
              </div>
              <h4>{club.name}</h4>
              <span className="hot-club-cat">{club.category}</span>
              <div className="hot-club-tags">
                {club.beginnerFriendly && <span className="mini-tag tag-green">零基础友好</span>}
                {club.introvertFriendly && <span className="mini-tag tag-blue">内向友好</span>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <h2>准备好开启你的社团之旅了吗？</h2>
        <p>只需 2 分钟，AI 帮你找到最合适的社团</p>
        <button className="btn-primary btn-lg" onClick={() => nav('/explore')}>
          开始智能匹配 →
        </button>
      </section>
    </div>
  )
}
