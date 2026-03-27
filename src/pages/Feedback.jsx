import { useParams, useNavigate } from 'react-router-dom'
import clubs from '../data/clubs'

export default function Feedback() {
  const { type, id } = useParams()
  const nav = useNavigate()
  const club = clubs.find(c => c.id === Number(id))

  const isRegister = type === 'register'

  return (
    <div className="page-feedback">
      <div className="feedback-card">
        <div className="feedback-icon">{isRegister ? '🎉' : '❤️'}</div>
        <h1>{isRegister ? '报名成功！' : '收藏成功！'}</h1>
        {club && <p className="feedback-club">{club.name}</p>}

        {isRegister ? (
          <div className="feedback-info">
            <div className="feedback-step">
              <span className="fstep-num">1</span>
              <div>
                <strong>等待社团联系</strong>
                <p>社团负责人会在 3 个工作日内通过微信/电话联系你</p>
              </div>
            </div>
            <div className="feedback-step">
              <span className="fstep-num">2</span>
              <div>
                <strong>参加招新见面会</strong>
                <p>部分社团会安排轻松的见面交流会，不用紧张</p>
              </div>
            </div>
            <div className="feedback-step">
              <span className="fstep-num">3</span>
              <div>
                <strong>正式加入社团</strong>
                <p>欢迎你成为社团大家庭的一员！</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="feedback-info">
            <p style={{ color: '#6b7280', lineHeight: 1.8 }}>
              已加入你的收藏夹，你可以在做出最终决定前继续浏览其他社团。<br />
              建议参加社团的开放日活动后再决定是否报名。
            </p>
          </div>
        )}

        <div className="feedback-actions">
          <button className="btn-primary btn-lg" onClick={() => nav('/results')}>
            🎯 查看更多推荐
          </button>
          <button className="btn-outline btn-lg" onClick={() => nav('/')}>
            🏠 返回首页
          </button>
        </div>
      </div>
    </div>
  )
}
