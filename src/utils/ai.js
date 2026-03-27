import clubs from '../data/clubs'

/* ═══════════════════════════════════════════════════════════════
   自然语言解析
   ═══════════════════════════════════════════════════════════════ */
export function parseNaturalLanguage(text) {
  const result = {
    interests: [],
    abilities: [],
    timeAvailability: 'medium',
    activityStyle: [],
    socialPreference: 'moderate',
    tryNew: true,
    specialModes: [],
    lifeGoals: [],
  }

  const interestMap = {
    '摄影|拍照|拍摄|镜头|记录': '艺术创作',
    '辩论|演讲|表达|口才': '思维表达',
    '志愿|公益|帮助|奉献|支教': '公益服务',
    '创业|商业|赚钱|项目|商业': '商业实践',
    '编程|代码|技术|开发|计算机|AI|人工智能': '科技创造',
    '跳舞|舞蹈|街舞': '运动艺术',
    '心理|情绪|成长|自我|冥想': '心理成长',
    '运动|打球|羽毛球|篮球|健身|锻炼': '体育运动',
    '媒体|写作|视频|拍视频|公众号|记者': '传媒创作',
    '桌游|游戏|娱乐|剧本杀': '休闲社交',
    '机器人|硬件|工程|3D打印': '科技创造',
    '环保|自然|绿色|可持续': '公益服务',
  }
  for (const [pattern, category] of Object.entries(interestMap)) {
    if (new RegExp(pattern).test(text) && !result.interests.includes(category)) {
      result.interests.push(category)
    }
  }

  if (/内向|害羞|不善社交|安静|怕生|社恐/.test(text)) {
    result.socialPreference = 'low'; result.specialModes.push('introvert')
  }
  if (/忙|时间少|没时间|课多|兼职|时间有限|不想太忙/.test(text)) {
    result.timeAvailability = 'low'; result.specialModes.push('limited_time')
  }
  if (/零基础|没经验|新手|不会|没学过|没接触/.test(text)) {
    result.specialModes.push('beginner')
  }
  if (/不知道|不确定|不明确|没想好|迷茫|没什么兴趣/.test(text)) {
    result.specialModes.push('explorer'); result.tryNew = true
  }
  if (/提升|成长|锻炼|能力|学习|进步/.test(text)) {
    result.specialModes.push('growth')
  }
  if (/朋友|交友|认识人|社交|不孤单/.test(text)) {
    result.abilities.push('社交能力'); result.lifeGoals.push('拓展社交圈')
  }
  if (/充实|有意义|丰富/.test(text)) {
    result.tryNew = true; result.specialModes.push('explorer')
    result.lifeGoals.push('丰富大学生活')
  }

  const abilityMap = {
    '表达|演讲|口才': '表达能力', '领导|组织|管理': '领导力',
    '创作|创意|设计': '创作能力', '技术|编程|开发': '技术能力',
    '思维|逻辑|分析': '逻辑思维', '自信|勇气|突破': '自信心',
    '身体|体质|健康|运动': '身体素质',
  }
  for (const [pattern, ability] of Object.entries(abilityMap)) {
    if (new RegExp(pattern).test(text) && !result.abilities.includes(ability)) result.abilities.push(ability)
  }

  if (result.interests.length === 0) {
    result.interests = ['兴趣探索']; result.specialModes.push('explorer')
  }
  return result
}

/* ═══════════════════════════════════════════════════════════════
   用户画像生成
   ═══════════════════════════════════════════════════════════════ */
const profileTypes = {
  introvert_explorer: { name: '低压力探索型', emoji: '🌿', color: '#10b981' },
  growth_oriented: { name: '成长导向实践型', emoji: '🚀', color: '#6366f1' },
  clear_interest: { name: '兴趣明确行动型', emoji: '🎯', color: '#f59e0b' },
  time_efficient: { name: '高效轻参与型', emoji: '⚡', color: '#3b82f6' },
  brave_beginner: { name: '零基础勇敢尝试型', emoji: '🌱', color: '#8b5cf6' },
  balanced: { name: '均衡发展型', emoji: '⚖️', color: '#64748b' },
  social_explorer: { name: '社交拓展型', emoji: '🤝', color: '#ec4899' },
}

export function generateProfile(inputs) {
  const { interests, abilities, timeAvailability, socialPreference, tryNew, specialModes = [], lifeGoals = [] } = inputs

  // 决定画像类型
  let typeKey = 'balanced'
  if (specialModes.includes('introvert') && (specialModes.includes('explorer') || specialModes.includes('beginner'))) {
    typeKey = 'introvert_explorer'
  } else if (specialModes.includes('growth')) {
    typeKey = 'growth_oriented'
  } else if (interests.length >= 2 && !specialModes.includes('explorer')) {
    typeKey = 'clear_interest'
  } else if (specialModes.includes('limited_time')) {
    typeKey = 'time_efficient'
  } else if (specialModes.includes('beginner')) {
    typeKey = 'brave_beginner'
  } else if (specialModes.includes('introvert')) {
    typeKey = 'introvert_explorer'
  } else if (socialPreference === 'high') {
    typeKey = 'social_explorer'
  } else if (specialModes.includes('explorer')) {
    typeKey = 'brave_beginner'
  }

  const pt = profileTypes[typeKey]
  const interestKeywords = interests.length > 0 ? interests : ['广泛探索']
  const growthGoals = abilities.length > 0 ? abilities : specialModes.includes('growth') ? ['综合能力提升'] : ['自我发现']
  const timeMap = { low: '轻度参与（每周1-2小时）', medium: '适度参与（每周3-4小时）', high: '深度参与（每周5小时+）' }

  // 适合方向
  const suitableDirections = []
  const avoidDirections = []

  if (socialPreference === 'low' || specialModes.includes('introvert')) {
    suitableDirections.push('低社交压力型社团', '自由探索型社团', '独立创作型社团')
    avoidDirections.push('高强度竞技型社团', '需要频繁公开发言的社团')
  }
  if (specialModes.includes('beginner')) {
    suitableDirections.push('零基础友好型社团', '有系统教学的社团')
    avoidDirections.push('有选拔门槛的社团')
  }
  if (specialModes.includes('limited_time')) {
    suitableDirections.push('灵活参与型社团', '低频活动型社团')
    avoidDirections.push('每周需投入5小时以上的社团')
  }
  if (specialModes.includes('growth')) {
    suitableDirections.push('能力提升型社团', '实战项目型社团')
  }
  if (suitableDirections.length === 0) {
    suitableDirections.push('综合匹配型社团', '轻松体验型社团')
  }
  if (avoidDirections.length === 0) {
    avoidDirections.push('暂无明确不建议方向，保持开放心态即可')
  }

  // 总结文案
  const summaryParts = []
  if (specialModes.includes('introvert')) summaryParts.push('你偏好安静和低压力的社交环境，我们为你优先筛选了氛围友善、节奏轻松的社团')
  if (specialModes.includes('limited_time')) summaryParts.push('你的课余时间比较有限，推荐列表中已过滤掉时间投入过高的社团')
  if (specialModes.includes('beginner')) summaryParts.push('你希望尝试新事物但担心没有经验，所有推荐都是零基础友好的')
  if (specialModes.includes('explorer')) summaryParts.push('你正在探索自己的兴趣方向，我们特别加入了一些"意料之外"的探索型推荐')
  if (specialModes.includes('growth')) summaryParts.push('你有明确的成长目标，推荐的社团都能带来实质性的能力提升')
  if (summaryParts.length === 0) summaryParts.push('你对大学社团生活有积极的期待，我们综合你的兴趣和偏好为你精准推荐')

  const socialLabel = { low: '偏内向，喜欢安静和小范围交流', moderate: '适中，能社交也享受独处', high: '外向活跃，享受认识新朋友' }

  return {
    typeKey,
    typeName: pt.name,
    typeEmoji: pt.emoji,
    typeColor: pt.color,
    interestKeywords,
    growthGoals,
    timePref: timeMap[timeAvailability] || timeMap.medium,
    timeAvailability: timeAvailability || 'medium',
    socialPreference: socialPreference || 'moderate',
    socialLabel: socialLabel[socialPreference] || socialLabel.moderate,
    suitableDirections,
    avoidDirections,
    summary: summaryParts.join('。') + '。',
    specialModes,
    lifeGoals: lifeGoals.length > 0 ? lifeGoals : ['让大学更充实'],
  }
}

/* ═══════════════════════════════════════════════════════════════
   智能匹配
   ═══════════════════════════════════════════════════════════════ */
export function matchClubs(profile) {
  const scored = clubs.map(club => {
    let score = 50
    for (const interest of profile.interestKeywords) {
      if (club.category === interest) score += 25
      if (club.tags.some(t => interest.includes(t) || t.includes(interest))) score += 8
    }
    for (const goal of profile.growthGoals) {
      if (club.growthGoals.some(g => g.includes(goal) || goal.includes(g))) score += 10
    }
    if (profile.socialPreference === 'low') {
      if (club.introvertFriendly) score += 15
      if (club.socialPressureLevel === 'low') score += 10
      if (club.socialPressureLevel === 'high') score -= 20
    } else if (profile.socialPreference === 'high') {
      if (club.socialPressureLevel !== 'low') score += 5
    }
    const timeCostMap = { '1-2小时': 1, '2-3小时': 2, '2-4小时': 3, '3-5小时': 4, '4-6小时': 5 }
    const clubTime = timeCostMap[club.weeklyTimeCost] || 3
    if (profile.timeAvailability === 'low') {
      if (clubTime <= 2) score += 15; else if (clubTime >= 4) score -= 15
    } else if (profile.timeAvailability === 'high') {
      if (clubTime >= 3) score += 8
    }
    const modes = profile.specialModes || []
    if (modes.includes('beginner') && club.beginnerFriendly) score += 15
    if (modes.includes('introvert') && club.introvertFriendly) score += 15
    if (modes.includes('limited_time') && (club.activityFrequency.includes('月') || clubTime <= 2)) score += 12
    if (modes.includes('explorer') && club.signupDifficulty === 'easy') score += 8

    const userTypeMap = { explorer: '兴趣探索型', introvert: '内向型', beginner: '零基础新手', limited_time: '时间有限型', growth: '成长导向型' }
    for (const mode of modes) {
      if (club.suitableFor.includes(userTypeMap[mode])) score += 10
    }

    score = Math.min(99, Math.max(30, score + Math.floor(Math.random() * 5) - 2))
    return { ...club, matchScore: score }
  })
  scored.sort((a, b) => b.matchScore - a.matchScore)
  return scored
}

/* ═══════════════════════════════════════════════════════════════
   推荐理由 & 分层 & 决策建议
   ═══════════════════════════════════════════════════════════════ */
export function generateReason(profile, club) {
  const reasons = []
  for (const interest of profile.interestKeywords) {
    if (club.category === interest || club.tags.some(t => interest.includes(t)))
      reasons.push(`和你对「${interest}」的兴趣高度匹配`)
  }
  for (const goal of profile.growthGoals) {
    const m = club.growthGoals.find(g => g.includes(goal) || goal.includes(g))
    if (m) reasons.push(`能帮助你提升「${m}」`)
  }
  if (profile.socialPreference === 'low' && club.introvertFriendly) reasons.push('氛围轻松友善，适合偏内向的你')
  if ((profile.specialModes || []).includes('limited_time') && (club.weeklyTimeCost.includes('1-2') || club.weeklyTimeCost.includes('2-3')))
    reasons.push(`每周只需 ${club.weeklyTimeCost}，不占用太多时间`)
  if ((profile.specialModes || []).includes('beginner') && club.beginnerFriendly)
    reasons.push('零基础也能轻松加入')
  if (reasons.length === 0) reasons.push(`${club.atmosphere}，值得尝试`)
  return reasons.slice(0, 3).join('；') + '。'
}

export function categorizeRecommendations(matchedClubs) {
  const all = [...matchedClubs]
  const bestMatch = all.filter(c => c.matchScore >= 80).slice(0, 4)
  const canTry = all.filter(c => c.matchScore >= 60 && c.matchScore < 80).slice(0, 4)
  const explore = all.filter(c => c.matchScore < 60).slice(0, 4)

  if (bestMatch.length === 0) bestMatch.push(...all.slice(0, 2))
  if (canTry.length === 0 && all.length > 2) canTry.push(...all.slice(2, 5).filter(c => !bestMatch.includes(c)))
  if (explore.length === 0 && all.length > 5) explore.push(...all.slice(5, 8).filter(c => !bestMatch.includes(c) && !canTry.includes(c)))

  return { bestMatch, canTry, explore }
}

export function getDecisionAdvice(matchedClubs, profile) {
  const top = matchedClubs.slice(0, 8)
  const stable = top.find(c => c.beginnerFriendly && c.signupDifficulty === 'easy' && c.socialPressureLevel === 'low')
  const exploratory = top.find(c => !profile.interestKeywords.includes(c.category) && c.beginnerFriendly && c !== stable)
  const growth = top.find(c => c.growthGoals.length >= 3 && c !== stable && c !== exploratory)

  const strategies = []
  if (stable) strategies.push({ type: '稳妥型', icon: '🛡️', club: stable, reason: `门槛低、氛围好，是最稳妥的起步选择` })
  if (exploratory) strategies.push({ type: '探索型', icon: '🔭', club: exploratory, reason: `接触全新领域，拓宽你的视野` })
  if (growth) strategies.push({ type: '成长型', icon: '🚀', club: growth, reason: `多维度能力提升，适合追求成长的你` })

  const tips = []
  if ((profile.specialModes || []).includes('limited_time')) tips.push('你时间有限，建议优先报名 1-2 个社团，深度参与效果更好')
  if ((profile.specialModes || []).includes('explorer')) tips.push('你还在探索阶段，建议先收藏感兴趣的，参加开放日再决定')
  if ((profile.specialModes || []).includes('introvert')) tips.push('可以先选一个低压力社团适应，熟悉后再考虑挑战')
  if (tips.length === 0) tips.push('建议组合报名：1 个稳妥 + 1 个探索 + 1 个成长型，这是最优策略')
  return { strategies, tips }
}

/* ═══════════════════════════════════════════════════════════════
   AI 问答
   ═══════════════════════════════════════════════════════════════ */
export function answerQuestion(question, club) {
  const qa = {
    '这个社团忙不忙？': `${club.name}的活动频率是${club.activityFrequency}，每周大约需要投入 ${club.weeklyTimeCost}。${club.weeklyTimeCost.includes('1-2') || club.weeklyTimeCost.includes('2-3') ? '总体来说时间投入不大，不会影响正常学习。' : '时间投入中等偏多，建议合理安排。'}`,
    '适合零基础吗？': club.beginnerFriendly
      ? `完全适合！${club.name}对零基础非常友好，会有专门的入门教学和引导。`
      : `${club.name}有一定技能门槛，建议先了解基础知识再加入。`,
    '我比较内向，适合吗？': club.introvertFriendly
      ? `很适合你！${club.name}的社交压力${club.socialPressureLevel === 'low' ? '很低' : '适中'}，氛围${club.atmosphere.slice(0, 8)}，内向同学也能很好融入。`
      : `${club.name}的活动互动性较强。如果你想挑战自我可以试试，但也有更适合内向同学的选择。`,
    '我应该报几个社团？': '建议报 2-3 个社团。一个作为主社团深度参与，一两个辅助探索。不建议超过 3 个，精力分散反而每个都参与不深。',
  }
  return qa[question] || `关于${club.name}的更多信息，建议参加社团的招新宣讲会了解详情。`
}
