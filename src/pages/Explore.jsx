import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { parseNaturalLanguage, generateProfile, matchClubs } from '../utils/ai'

const interestOptions = ['艺术创作', '思维表达', '公益服务', '商业实践', '科技创造', '运动艺术', '心理成长', '体育运动', '传媒创作', '休闲社交']
const abilityOptions = ['表达能力', '领导力', '创作能力', '技术能力', '逻辑思维', '自信心', '身体素质', '社交能力', '项目经验', '组织能力']
const lifeGoalOptions = ['拓展社交圈', '丰富大学生活', '培养一技之长', '锻炼职场能力', '找到志同道合的朋友', '探索自我兴趣']

const TOTAL_STEPS = 6

const loadingSteps = [
  { icon: '🧠', text: '分析兴趣偏好中...' },
  { icon: '👤', text: '识别社交与时间偏好中...' },
  { icon: '🎨', text: '生成个性化画像中...' },
  { icon: '🔍', text: '匹配社团数据库中...' },
  { icon: '💡', text: '生成推荐理由中...' },
  { icon: '✅', text: '完成！' },
]

export default function Explore() {
  const nav = useNavigate()
  const [searchParams] = useSearchParams()
  const { dispatch } = useApp()
  const [step, setStep] = useState(0) // 0=模式选择, 1-6=问卷步骤
  const [loading, setLoading] = useState(false)
  const [loadingIdx, setLoadingIdx] = useState(0)

  // form state
  const [lifeGoals, setLifeGoals] = useState([])
  const [interests, setInterests] = useState([])
  const [time, setTime] = useState('medium')
  const [social, setSocial] = useState('moderate')
  const [abilities, setAbilities] = useState([])
  const [text, setText] = useState('')
  const [selectedModes, setSelectedModes] = useState([])

  // 快捷模式入口
  useEffect(() => {
    const quick = searchParams.get('quick')
    if (quick) handleQuickMode(quick)
  }, [])

  const toggle = (arr, setter, val) => setter(arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val])

  const doSubmit = (inputs) => {
    setLoading(true)
    setLoadingIdx(0)
    const interval = setInterval(() => {
      setLoadingIdx(prev => {
        if (prev >= loadingSteps.length - 1) { clearInterval(interval); return prev }
        return prev + 1
      })
    }, 600)

    setTimeout(() => {
      clearInterval(interval)
      const profile = generateProfile(inputs)
      const matched = matchClubs(profile)
      dispatch({ type: 'SET_INPUTS', payload: inputs })
      dispatch({ type: 'SET_PROFILE', payload: profile })
      dispatch({ type: 'SET_MATCHED', payload: matched })
      setLoading(false)
      nav('/profile')
    }, 3600)
  }

  const handleQuickMode = (mode) => {
    const inputs = {
      interests: [], abilities: [], lifeGoals: [],
      timeAvailability: mode === 'limited_time' ? 'low' : 'medium',
      activityStyle: [],
      socialPreference: mode === 'introvert' ? 'low' : 'moderate',
      tryNew: true,
      specialModes: [mode],
    }
    doSubmit(inputs)
  }

  const handleFinalSubmit = () => {
    const inputs = {
      interests, abilities, lifeGoals,
      timeAvailability: time,
      activityStyle: [],
      socialPreference: social,
      tryNew: true,
      specialModes: selectedModes,
    }
    doSubmit(inputs)
  }

  const handleTextSubmit = () => {
    const inputs = parseNaturalLanguage(text)
    doSubmit(inputs)
  }

  // Loading screen
  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <h2>AI 正在为你分析...</h2>
        <div className="loading-steps-v2">
          {loadingSteps.map((s, i) => (
            <div key={i} className={`ls-item ${i <= loadingIdx ? 'ls-done' : ''} ${i === loadingIdx ? 'ls-active' : ''}`}>
              <span className="ls-icon">{i <= loadingIdx ? '✓' : s.icon}</span>
              <span>{s.text}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Step 0: 模式选择
  if (step === 0) {
    return (
      <div className="page-explore">
        <div className="explore-header">
          <h1>🔍 开始你的社团探索之旅</h1>
          <p>选择你喜欢的方式，让 AI 了解真正的你</p>
        </div>
        <div className="mode-cards">
          <div className="mode-card" onClick={() => setStep(1)}>
            <div className="mode-icon">📋</div>
            <h3>引导式问答</h3>
            <p>6 步引导问答，系统化了解你的偏好，推荐更精准</p>
            <span className="mode-tag">推荐 · 2 分钟</span>
          </div>
          <div className="mode-card" onClick={() => setStep(-1)}>
            <div className="mode-icon">💬</div>
            <h3>自然语言描述</h3>
            <p>用你自己的话说说情况，AI 帮你解析意图</p>
            <span className="mode-tag tag-alt">灵活 · 30 秒</span>
          </div>
        </div>
        <div className="special-section">
          <h3>⚡ 快捷通道</h3>
          <p>如果你属于以下情况，直接点击即可获取推荐</p>
          <div className="special-grid">
            {[
              { id: 'explorer', icon: '🔮', label: '我还不知道自己喜欢什么', desc: '从大学期望出发帮你发现方向' },
              { id: 'introvert', icon: '🌿', label: '我希望低社交压力', desc: '推荐氛围轻松、节奏舒适的社团' },
              { id: 'limited_time', icon: '⏰', label: '我时间比较少', desc: '筛选低频率、灵活参与的社团' },
              { id: 'beginner', icon: '🌱', label: '我是零基础新手', desc: '推荐对新手最友好的社团' },
              { id: 'growth', icon: '🚀', label: '我想通过社团提升能力', desc: '推荐能带来实质成长的社团' },
            ].map(m => (
              <div className="special-card" key={m.id} onClick={() => handleQuickMode(m.id)}>
                <span className="special-icon">{m.icon}</span>
                <div className="special-text">
                  <strong>{m.label}</strong>
                  <p>{m.desc}</p>
                </div>
                <span className="qe-arrow">→</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // 自然语言模式
  if (step === -1) {
    return (
      <div className="page-explore">
        <div className="explore-header">
          <button className="btn-back" onClick={() => setStep(0)}>← 返回</button>
          <h1>💬 用你自己的话描述</h1>
          <p>告诉 AI 你的兴趣、性格、时间安排和期望</p>
        </div>
        <div className="text-input-section">
          <textarea className="text-input" rows={5} value={text} onChange={e => setText(e.target.value)}
            placeholder="例如：我比较内向，但想认识一些朋友，不想太忙，有什么适合我的社团？" />
          <div className="text-examples">
            <p>💡 试试这些：</p>
            {[
              '我比较内向，但想认识一些朋友，不想太忙，有什么适合我的社团？',
              '我对编程和技术很感兴趣，想提升项目经验，零基础可以吗？',
              '我现在没什么明确兴趣，但想让大学生活更充实一些',
              '我喜欢摄影和户外活动，时间不太多',
            ].map((ex, i) => (
              <button key={i} className="example-btn" onClick={() => setText(ex)}>{ex}</button>
            ))}
          </div>
          <button className="btn-primary btn-lg" disabled={!text.trim()} onClick={handleTextSubmit} style={{ width: '100%', marginTop: 20 }}>
            🧠 AI 开始分析
          </button>
        </div>
      </div>
    )
  }

  // Step 1-6 引导式问答
  const stepConfig = [
    null, // placeholder for index 0
    {
      title: '你希望大学生活更偏向什么？',
      sub: '选择你最看重的（可多选）',
      type: 'chips',
      options: lifeGoalOptions,
      value: lifeGoals,
      setter: setLifeGoals,
    },
    {
      title: '你对哪些领域感兴趣？',
      sub: '选择你可能想尝试的方向（可多选，不选也没关系）',
      type: 'chips',
      options: interestOptions,
      value: interests,
      setter: setInterests,
    },
    {
      title: '你每周愿意投入多少时间？',
      sub: '根据你的课程和其他安排来选择',
      type: 'radio',
      options: [
        { val: 'low', label: '⏰ 1-2 小时 — 轻度体验，不影响学习' },
        { val: 'medium', label: '📅 3-4 小时 — 适度参与，有所收获' },
        { val: 'high', label: '🔥 5 小时以上 — 深度投入，全面成长' },
      ],
      value: time,
      setter: setTime,
    },
    {
      title: '你的社交偏好是？',
      sub: '这会影响我们推荐社团的氛围类型',
      type: 'radio',
      options: [
        { val: 'low', label: '🌿 偏内向，喜欢安静和小范围交流' },
        { val: 'moderate', label: '😊 适中，能社交也享受独处' },
        { val: 'high', label: '🎉 外向活跃，享受认识新朋友' },
      ],
      value: social,
      setter: setSocial,
    },
    {
      title: '你希望提升哪些能力？',
      sub: '可多选，我们会据此推荐最能帮你成长的社团',
      type: 'chips',
      options: abilityOptions,
      value: abilities,
      setter: setAbilities,
    },
    {
      title: '最后一步：还有什么想补充的？',
      sub: '勾选符合你的标签，或跳过直接获取推荐',
      type: 'special',
    },
  ]

  const current = stepConfig[step]

  return (
    <div className="page-explore">
      <div className="explore-header">
        <button className="btn-back" onClick={() => setStep(step > 1 ? step - 1 : 0)}>← 返回上一步</button>
        <div className="step-progress">
          <div className="sp-bar"><div className="sp-fill" style={{ width: `${(step / TOTAL_STEPS) * 100}%` }} /></div>
          <span className="sp-label">第 {step} / {TOTAL_STEPS} 步</span>
        </div>
      </div>

      <div className="questionnaire-v2">
        <h2 className="q-title">{current.title}</h2>
        <p className="q-sub">{current.sub}</p>

        {current.type === 'chips' && (
          <div className="chip-group-v2">
            {current.options.map(opt => (
              <button key={opt} className={`chip-v2 ${current.value.includes(opt) ? 'chip-active' : ''}`}
                onClick={() => toggle(current.value, current.setter, opt)}>
                {opt}
              </button>
            ))}
          </div>
        )}

        {current.type === 'radio' && (
          <div className="radio-group-v2">
            {current.options.map(opt => (
              <label key={opt.val} className={`radio-card-v2 ${current.value === opt.val ? 'radio-active' : ''}`}
                onClick={() => current.setter(opt.val)}>
                <div className={`radio-dot ${current.value === opt.val ? 'dot-active' : ''}`} />
                {opt.label}
              </label>
            ))}
          </div>
        )}

        {current.type === 'special' && (
          <div className="chip-group-v2">
            {[
              { id: 'explorer', label: '🔮 我还不确定自己的兴趣' },
              { id: 'introvert', label: '🌿 我希望低社交压力' },
              { id: 'limited_time', label: '⏰ 我时间很有限' },
              { id: 'beginner', label: '🌱 我是完全零基础' },
              { id: 'growth', label: '🚀 我追求能力成长' },
            ].map(m => (
              <button key={m.id} className={`chip-v2 ${selectedModes.includes(m.id) ? 'chip-active' : ''}`}
                onClick={() => toggle(selectedModes, setSelectedModes, m.id)}>
                {m.label}
              </button>
            ))}
          </div>
        )}

        <div className="step-actions">
          {step < TOTAL_STEPS ? (
            <button className="btn-primary btn-lg" onClick={() => setStep(step + 1)} style={{ width: '100%' }}>
              下一步 →
            </button>
          ) : (
            <button className="btn-primary btn-lg" onClick={handleFinalSubmit} style={{ width: '100%' }}>
              🧠 生成我的 AI 画像和推荐
            </button>
          )}
          {step === TOTAL_STEPS && (
            <button className="btn-outline" onClick={handleFinalSubmit} style={{ width: '100%', marginTop: 8 }}>
              跳过补充，直接获取推荐
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
