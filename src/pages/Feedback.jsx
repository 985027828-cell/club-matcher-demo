import { useParams, useNavigate } from 'react-router-dom'
import clubs from '../data/clubs'

export default function Feedback() {
  const { type, id } = useParams()
  const nav = useNavigate()
  const club = clubs.find(c => c.id === Number(id))
  const isRegister = type === 'register'

  return (
    <div className="page-feedback">
      <div className="feedback-card-v2">
        <div className="fc-icon">{isRegister ? '🎉' : '❤️'}</div>
        <h1>{isRegister ? '报名成功！' : '收藏成功！'}</h1>
        {club && <p className="fc-club">{club.name}</p>}

        {isRegister ? (
          <div className="fc-steps">
            {[
              { n: '1', title: '等待社团联系', desc: '社团负责人会在 3 个工作日内通过微信联系你' },
              { n: '2', title: '参加招新见面会', desc: '部分社团会安排轻松的见面交流会' },
              { n: '3', title: '正式成为成员', desc: '欢迎加入！开始你的社团之旅' },
            ].map(s => (
              <div className="fc-step" key={s.n}>
                <span className="fcs-num">{s.n}</span>
                <div><strong>{s.title}</strong><p>{s.desc}</p></div>
              </div>
            ))}
          </div>
        ) : (
          <p className="fc-desc">已加入收藏夹。建议参加社团开放日活动后再做最终决定。</p>
        )}

        <div className="fc-actions">
          <button className="btn-primary btn-lg" onClick={() => nav('/results')}>🎯 查看更多推荐</button>
          <button className="btn-outline btn-lg" onClick={() => nav('/my')}>📋 我的推荐中心</button>
          <button className="btn-outline btn-lg" onClick={() => nav('/')}>🏠 返回首页</button>
        </div>
      </div>
    </div>
  )
}
