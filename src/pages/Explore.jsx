import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { parseNaturalLanguage, generateProfile, matchClubs } from '../utils/ai'

const interestOptions = ['艺术创作', '思维表达', '公益服务', '商业实践', '科技创造', '运动艺术', '心理成长', '体育运动', '传媒创作', '休闲社交']
const abilityOptions = ['表达能力', '领导力', '创作能力', '技术能力', '逻辑思维', '自信心', '身体素质', '社交能力', '项目经验', '组织能力']
const activityStyles = ['动手实践', '讨论交流', '户外活动', '线上协作', '比赛竞技', '轻松聚会']

const specialModes = [
  { id: 'explorer', icon: '🔮', label: '我还不知道自己喜欢什么', desc: '没关系，我们从你的大学期望出发' },
  { id: 'introvert', icon: '🌿', label: '我希望低社交压力', desc: '为你推荐氛围轻松、节奏舒适的社团' },
  { id: 'limited_time', icon: '⏰', label: '我时间比较少', desc: '筛选低频率、灵活参与的社团' },
  { id: 'beginner', icon: '🌱', label: '我是零基础新手', desc: '优先推荐对新手最友好的社团' },
]

export default function Explore() {
  const nav = useNavigate()
  const { dispatch } = useApp()
  const [mode, setMode] = useState('choose') // choose | questionnaire | text
  const [loading, setLoading] = useState(false)

  // questionnaire state
  const [interests, setInterests] = useState([])
  const [abilities, setAbilities] = useState([])
  const [time, setTime] = useState('medium')
  const [styles, setStyles] = useState([])
  const [social, setSocial] = useState('moderate')
  const [tryNew, setTryNew] = useState(true)
  const [selectedModes, setSelectedModes] = useState([])

  // text state
  const [text, setText] = useState('')

  const toggleArray = (arr, setter, val) => {
    setter(arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val])
  }

  const handleSubmit = () => {
    setLoading(true)
    setTimeout(() => {
      let inputs
      if (mode === 'text') {
        inputs = parseNaturalLanguage(text)
      } else {
        inputs = {
          interests,
          abilities,
          timeAvailability: time,
          activityStyle: styles,
          socialPreference: social,
          tryNew,
          specialModes: selectedModes,
        }
      }

      const profile = generateProfile(inputs)
      const matched = matchClubs(profile)

      dispatch({ type: 'SET_INPUTS', payload: inputs })
      dispatch({ type: 'SET_PROFILE', payload: profile })
      dispatch({ type: 'SET_MATCHED', payload: matched })

      setLoading(false)
      nav('/profile')
    }, 1500)
  }

  const handleSpecialMode = (modeId) => {
    setLoading(true)
    setTimeout(() => {
      const inputs = {
        interests: [],
        abilities: [],
        timeAvailability: modeId === 'limited_time' ? 'low' : 'medium',
        activityStyle: [],
        socialPreference: modeId === 'introvert' ? 'low' : 'moderate',
        tryNew: true,
        specialModes: [modeId],
      }
      const profile = generateProfile(inputs)
      const matched = matchClubs(profile)
      dispatch({ type: 'SET_INPUTS', payload: inputs })
      dispatch({ type: 'SET_PROFILE', payload: profile })
      dispatch({ type: 'SET_MATCHED', payload: matched })
      setLoading(false)
      nav('/profile')
    }, 1500)
  }

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <h2>AI 正在分析你的偏好...</h2>
        <p>正在生成你的专属画像和社团推荐</p>
        <div className="loading-steps">
          <div className="loading-step active">🧠 理解你的输入</div>
          <div className="loading-step">🎨 生成用户画像</div>
          <div className="loading-step">🎯 智能匹配社团</div>
          <div className="loading-step">💡 生成推荐理由</div>
        </div>
      </div>
    )
  }

  // Mode selection
  if (mode === 'choose') {
    return (
      <div className="page-explore">
        <div className="explore-header">
          <h1>🔍 兴趣探索</h1>
          <p>选择你喜欢的方式，让 AI 了解你</p>
        </div>

        <div className="mode-cards">
          <div className="mode-card" onClick={() => setMode('questionnaire')}>
            <div className="mode-icon">📋</div>
            <h3>结构化问卷</h3>
            <p>回答几个简单的选择题，系统化地了解你的偏好</p>
            <span className="mode-tag">推荐 · 2分钟</span>
          </div>
          <div className="mode-card" onClick={() => setMode('text')}>
            <div className="mode-icon">💬</div>
            <h3>自然语言描述</h3>
            <p>用你自己的话说说你的情况和期望，AI 帮你解析</p>
            <span className="mode-tag">灵活 · 30秒</span>
          </div>
        </div>

        <div className="special-section">
          <h3>🌟 特殊模式入口</h3>
          <p>如果你属于以下情况，可以直接点击快速获取推荐</p>
          <div className="special-grid">
            {specialModes.map(m => (
              <div className="special-card" key={m.id} onClick={() => handleSpecialMode(m.id)}>
                <span className="special-icon">{m.icon}</span>
                <strong>{m.label}</strong>
                <p>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Natural language input
  if (mode === 'text') {
    return (
      <div className="page-explore">
        <div className="explore-header">
          <button className="btn-back" onClick={() => setMode('choose')}>← 返回</button>
          <h1>💬 用你自己的话描述</h1>
          <p>告诉 AI 你的兴趣、性格、时间安排和期望，它会理解你</p>
        </div>

        <div className="text-input-section">
          <textarea
            className="text-input"
            rows={5}
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="例如：我比较内向，但想认识一些朋友，不想太忙，有什么适合我的社团？"
          />
          <div className="text-examples">
            <p>试试这些：</p>
            {[
              '我比较内向，但想认识一些朋友，不想太忙，有什么适合我的社团？',
              '我对编程和技术很感兴趣，想提升项目经验',
              '我现在没什么明确兴趣，但想让大学生活更充实一些',
              '我喜欢摄影和户外活动，时间不太多，零基础可以吗？',
            ].map((ex, i) => (
              <button key={i} className="example-btn" onClick={() => setText(ex)}>
                {ex}
              </button>
            ))}
          </div>
          <button
            className="btn-primary btn-lg"
            disabled={!text.trim()}
            onClick={handleSubmit}
            style={{ width: '100%', marginTop: 20 }}
          >
            🧠 AI 开始分析
          </button>
        </div>
      </div>
    )
  }

  // Questionnaire
  return (
    <div className="page-explore">
      <div className="explore-header">
        <button className="btn-back" onClick={() => setMode('choose')}>← 返回</button>
        <h1>📋 兴趣探索问卷</h1>
        <p>回答以下问题，帮助 AI 更精准地了解你</p>
      </div>

      <div className="questionnaire">
        {/* Q1 兴趣方向 */}
        <div className="q-section">
          <h3>1. 你对哪些领域感兴趣？<span className="q-hint">可多选</span></h3>
          <div className="chip-group">
            {interestOptions.map(opt => (
              <button
                key={opt}
                className={`chip ${interests.includes(opt) ? 'chip-active' : ''}`}
                onClick={() => toggleArray(interests, setInterests, opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Q2 能力提升 */}
        <div className="q-section">
          <h3>2. 你希望提升哪些能力？<span className="q-hint">可多选</span></h3>
          <div className="chip-group">
            {abilityOptions.map(opt => (
              <button
                key={opt}
                className={`chip ${abilities.includes(opt) ? 'chip-active' : ''}`}
                onClick={() => toggleArray(abilities, setAbilities, opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Q3 时间 */}
        <div className="q-section">
          <h3>3. 你每周可以投入多少时间？</h3>
          <div className="radio-group">
            {[
              { val: 'low', label: '1-2 小时（轻度参与）' },
              { val: 'medium', label: '3-4 小时（适度参与）' },
              { val: 'high', label: '5 小时以上（深度参与）' },
            ].map(opt => (
              <label key={opt.val} className={`radio-card ${time === opt.val ? 'radio-active' : ''}`}>
                <input type="radio" name="time" checked={time === opt.val} onChange={() => setTime(opt.val)} />
                {opt.label}
              </label>
            ))}
          </div>
        </div>

        {/* Q4 活动方式 */}
        <div className="q-section">
          <h3>4. 你偏好什么样的活动方式？<span className="q-hint">可多选</span></h3>
          <div className="chip-group">
            {activityStyles.map(opt => (
              <button
                key={opt}
                className={`chip ${styles.includes(opt) ? 'chip-active' : ''}`}
                onClick={() => toggleArray(styles, setStyles, opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Q5 社交偏好 */}
        <div className="q-section">
          <h3>5. 你的社交偏好是？</h3>
          <div className="radio-group">
            {[
              { val: 'low', label: '🌿 偏内向，喜欢安静和小范围交流' },
              { val: 'moderate', label: '😊 适中，能社交也享受独处' },
              { val: 'high', label: '🎉 喜欢热闹，享受认识新朋友' },
            ].map(opt => (
              <label key={opt.val} className={`radio-card ${social === opt.val ? 'radio-active' : ''}`}>
                <input type="radio" name="social" checked={social === opt.val} onChange={() => setSocial(opt.val)} />
                {opt.label}
              </label>
            ))}
          </div>
        </div>

        {/* Q6 尝试新领域 */}
        <div className="q-section">
          <h3>6. 你愿意尝试之前没接触过的领域吗？</h3>
          <div className="radio-group">
            <label className={`radio-card ${tryNew ? 'radio-active' : ''}`}>
              <input type="radio" name="tryNew" checked={tryNew} onChange={() => setTryNew(true)} />
              ✅ 愿意，我想拓宽视野
            </label>
            <label className={`radio-card ${!tryNew ? 'radio-active' : ''}`}>
              <input type="radio" name="tryNew" checked={!tryNew} onChange={() => setTryNew(false)} />
              🔒 更倾向选择自己了解的领域
            </label>
          </div>
        </div>

        {/* 特殊标记 */}
        <div className="q-section">
          <h3>7. 以下描述哪些符合你的情况？<span className="q-hint">可多选，可不选</span></h3>
          <div className="chip-group">
            {specialModes.map(m => (
              <button
                key={m.id}
                className={`chip ${selectedModes.includes(m.id) ? 'chip-active' : ''}`}
                onClick={() => toggleArray(selectedModes, setSelectedModes, m.id)}
              >
                {m.icon} {m.label}
              </button>
            ))}
          </div>
        </div>

        <button className="btn-primary btn-lg" onClick={handleSubmit} style={{ width: '100%', marginTop: 24 }}>
          🧠 生成我的 AI 画像和推荐
        </button>
      </div>
    </div>
  )
}
