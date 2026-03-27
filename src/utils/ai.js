import clubs from '../data/clubs'

/**
 * 解析自然语言输入，提取用户偏好关键词并映射到结构化输入
 */
export function parseNaturalLanguage(text) {
  const result = {
    interests: [],
    abilities: [],
    timeAvailability: 'medium',
    activityStyle: [],
    socialPreference: 'moderate',
    tryNew: true,
    specialModes: [],
  }

  const interestMap = {
    '摄影|拍照|拍摄|镜头': '艺术创作',
    '辩论|演讲|表达|口才': '思维表达',
    '志愿|公益|帮助|奉献': '公益服务',
    '创业|商业|赚钱|项目': '商业实践',
    '编程|代码|技术|开发|计算机|AI': '科技创造',
    '跳舞|舞蹈|街舞': '运动艺术',
    '心理|情绪|成长|自我': '心理成长',
    '运动|打球|羽毛球|篮球|健身': '体育运动',
    '媒体|写作|视频|拍视频|公众号': '传媒创作',
    '桌游|游戏|娱乐': '休闲社交',
    '机器人|硬件|工程': '科技创造',
    '环保|自然|绿色': '公益服务',
  }

  for (const [pattern, category] of Object.entries(interestMap)) {
    if (new RegExp(pattern).test(text)) {
      if (!result.interests.includes(category)) result.interests.push(category)
    }
  }

  if (/内向|害羞|不善社交|安静|怕生|社恐/.test(text)) {
    result.socialPreference = 'low'
    result.specialModes.push('introvert')
  }
  if (/忙|时间少|没时间|课多|兼职|时间有限|不想太忙/.test(text)) {
    result.timeAvailability = 'low'
    result.specialModes.push('limited_time')
  }
  if (/零基础|没经验|新手|不会|没学过|没接触/.test(text)) {
    result.specialModes.push('beginner')
  }
  if (/不知道|不确定|不明确|没想好|迷茫|没什么兴趣/.test(text)) {
    result.specialModes.push('explorer')
    result.tryNew = true
  }
  if (/提升|成长|锻炼|能力|学习|进步/.test(text)) {
    result.specialModes.push('growth')
  }
  if (/朋友|交友|认识|社交|不孤单/.test(text)) {
    result.abilities.push('社交能力')
    result.activityStyle.push('group')
  }
  if (/充实|有意义|丰富/.test(text)) {
    result.tryNew = true
    result.specialModes.push('explorer')
  }

  const abilityMap = {
    '表达|演讲|口才': '表达能力',
    '领导|组织|管理': '领导力',
    '创作|创意|设计': '创作能力',
    '技术|编程|开发': '技术能力',
    '思维|逻辑|分析': '逻辑思维',
    '自信|勇气|突破': '自信心',
    '身体|体质|健康|运动': '身体素质',
  }
  for (const [pattern, ability] of Object.entries(abilityMap)) {
    if (new RegExp(pattern).test(text)) result.abilities.push(ability)
  }

  if (result.interests.length === 0) {
    result.interests = ['兴趣探索']
    result.specialModes.push('explorer')
  }

  return result
}

/**
 * 生成 AI 用户画像
 */
export function generateProfile(inputs) {
  const { interests, abilities, timeAvailability, activityStyle, socialPreference, tryNew, specialModes } = inputs

  const styleMap = {
    explorer: '探索发现型',
    introvert: '安静内敛型',
    limited_time: '效率优先型',
    beginner: '勇敢尝试型',
    growth: '成长驱动型',
  }

  let style = '均衡发展型'
  for (const mode of (specialModes || [])) {
    if (styleMap[mode]) { style = styleMap[mode]; break }
  }

  const interestKeywords = interests.length > 0
    ? interests
    : ['广泛探索']

  const growthGoals = abilities.length > 0
    ? abilities
    : specialModes?.includes('growth')
      ? ['综合能力提升']
      : ['自我发现']

  const timeMap = { low: '轻度参与（每周1-2小时）', medium: '适度参与（每周3-4小时）', high: '深度参与（每周5小时+）' }
  const timePref = timeMap[timeAvailability] || timeMap.medium

  const clubTypes = []
  if (socialPreference === 'low' || specialModes?.includes('introvert')) {
    clubTypes.push('低社交压力型', '自由探索型')
  }
  if (specialModes?.includes('beginner')) {
    clubTypes.push('零基础友好型')
  }
  if (specialModes?.includes('growth')) {
    clubTypes.push('能力提升型', '实战导向型')
  }
  if (specialModes?.includes('limited_time')) {
    clubTypes.push('灵活轻参与型')
  }
  if (specialModes?.includes('explorer')) {
    clubTypes.push('开放体验型', '兴趣发现型')
  }
  if (clubTypes.length === 0) {
    clubTypes.push('综合匹配型')
  }

  const summaryParts = []
  if (specialModes?.includes('introvert')) {
    summaryParts.push('你偏好安静和低压力的环境，适合节奏轻松、氛围友善的社团')
  }
  if (specialModes?.includes('limited_time')) {
    summaryParts.push('你的课余时间比较有限，推荐活动频率低、参与灵活的社团')
  }
  if (specialModes?.includes('beginner')) {
    summaryParts.push('你希望尝试新事物但担心没有经验，我们优先为你匹配零基础友好的社团')
  }
  if (specialModes?.includes('explorer')) {
    summaryParts.push('你正在探索自己的兴趣方向，多尝试不同类型的社团是最好的策略')
  }
  if (specialModes?.includes('growth')) {
    summaryParts.push('你有明确的成长目标，推荐能带来实质能力提升的社团')
  }
  if (summaryParts.length === 0) {
    summaryParts.push('你对大学社团生活有积极的期待，我们综合你的兴趣和偏好为你精准推荐')
  }

  return {
    style,
    interestKeywords,
    growthGoals,
    timePref,
    clubTypes,
    summary: summaryParts.join('；') + '。',
    socialPreference,
    specialModes: specialModes || [],
  }
}

/**
 * 智能匹配社团并排序
 */
export function matchClubs(profile) {
  const scored = clubs.map(club => {
    let score = 50 // 基础分

    // 兴趣匹配
    for (const interest of profile.interestKeywords) {
      if (club.category === interest) score += 25
      if (club.tags.some(t => interest.includes(t) || t.includes(interest))) score += 10
    }

    // 成长目标匹配
    for (const goal of profile.growthGoals) {
      if (club.growthGoals.some(g => g.includes(goal) || goal.includes(g))) score += 10
    }

    // 社交偏好匹配
    if (profile.socialPreference === 'low') {
      if (club.introvertFriendly) score += 15
      if (club.socialPressureLevel === 'low') score += 10
      if (club.socialPressureLevel === 'high') score -= 20
    } else if (profile.socialPreference === 'high') {
      if (club.socialPressureLevel !== 'low') score += 5
    }

    // 时间匹配
    const timeCostValue = { '1-2小时': 1, '2-3小时': 2, '2-4小时': 3, '3-5小时': 4, '4-6小时': 5 }
    const clubTime = timeCostValue[club.weeklyTimeCost] || 3
    if (profile.timePref?.includes('轻度') && clubTime <= 2) score += 15
    else if (profile.timePref?.includes('轻度') && clubTime >= 4) score -= 15
    else if (profile.timePref?.includes('适度') && clubTime <= 3) score += 5
    else if (profile.timePref?.includes('深度') && clubTime >= 3) score += 10

    // 特殊模式加分
    if (profile.specialModes.includes('beginner') && club.beginnerFriendly) score += 15
    if (profile.specialModes.includes('introvert') && club.introvertFriendly) score += 15
    if (profile.specialModes.includes('limited_time')) {
      if (club.activityFrequency.includes('月') || club.weeklyTimeCost.includes('1-2') || club.weeklyTimeCost.includes('2-3')) {
        score += 12
      }
    }
    if (profile.specialModes.includes('explorer')) {
      if (club.signupDifficulty === 'easy') score += 8
      if (club.beginnerFriendly) score += 5
    }

    // 适合标签匹配
    const userTypeMap = {
      explorer: '兴趣探索型',
      introvert: '内向型',
      beginner: '零基础新手',
      limited_time: '时间有限型',
      growth: '成长导向型',
    }
    for (const mode of profile.specialModes) {
      if (club.suitableFor.includes(userTypeMap[mode])) score += 10
    }

    score = Math.min(99, Math.max(30, score))
    // 加一点随机性让结果更自然
    score += Math.floor(Math.random() * 5) - 2

    return { ...club, matchScore: Math.min(99, Math.max(30, score)) }
  })

  scored.sort((a, b) => b.matchScore - a.matchScore)
  return scored
}

/**
 * 生成个性化推荐理由
 */
export function generateReason(profile, club) {
  const reasons = []

  for (const interest of profile.interestKeywords) {
    if (club.category === interest || club.tags.some(t => interest.includes(t))) {
      reasons.push(`和你对「${interest}」的兴趣高度匹配`)
    }
  }

  for (const goal of profile.growthGoals) {
    const matched = club.growthGoals.find(g => g.includes(goal) || goal.includes(g))
    if (matched) reasons.push(`能帮助你提升「${matched}」`)
  }

  if (profile.socialPreference === 'low' && club.introvertFriendly) {
    reasons.push('氛围轻松友善，适合偏内向的你')
  }

  if (profile.specialModes.includes('limited_time') && (club.weeklyTimeCost.includes('1-2') || club.weeklyTimeCost.includes('2-3'))) {
    reasons.push(`每周只需 ${club.weeklyTimeCost}，不会占用太多时间`)
  }

  if (profile.specialModes.includes('beginner') && club.beginnerFriendly) {
    reasons.push('零基础也能轻松加入，不用担心没有经验')
  }

  if (reasons.length === 0) {
    reasons.push(`${club.atmosphere}，值得尝试`)
  }

  return reasons.slice(0, 3).join('；') + '。'
}

/**
 * 分层推荐
 */
export function categorizeRecommendations(matchedClubs) {
  const bestMatch = matchedClubs.filter(c => c.matchScore >= 80).slice(0, 3)
  const canTry = matchedClubs.filter(c => c.matchScore >= 60 && c.matchScore < 80).slice(0, 3)
  const explore = matchedClubs.filter(c => c.matchScore >= 40 && c.matchScore < 60).slice(0, 3)

  if (bestMatch.length === 0 && matchedClubs.length > 0) {
    bestMatch.push(...matchedClubs.slice(0, 2))
  }
  if (canTry.length === 0 && matchedClubs.length > 2) {
    canTry.push(...matchedClubs.slice(2, 5))
  }
  if (explore.length === 0 && matchedClubs.length > 5) {
    explore.push(...matchedClubs.slice(5, 8))
  }

  return { bestMatch, canTry, explore }
}

/**
 * 报名策略建议
 */
export function getDecisionAdvice(matchedClubs, profile) {
  const top = matchedClubs.slice(0, 6)
  const stable = top.find(c => c.beginnerFriendly && c.signupDifficulty === 'easy')
  const exploratory = top.find(c => !profile.interestKeywords.includes(c.category) && c.beginnerFriendly)
  const growth = top.find(c => c.growthGoals.length >= 3)

  const strategies = []

  if (stable) {
    strategies.push({
      type: '稳妥型选择',
      icon: '🛡️',
      club: stable.name,
      reason: `${stable.name}门槛低、氛围好，是最稳妥的起步选择`,
    })
  }
  if (exploratory && exploratory.id !== stable?.id) {
    strategies.push({
      type: '探索型选择',
      icon: '🔭',
      club: exploratory.name,
      reason: `${exploratory.name}可以让你接触全新领域，拓宽视野`,
    })
  }
  if (growth && growth.id !== stable?.id && growth.id !== exploratory?.id) {
    strategies.push({
      type: '成长型选择',
      icon: '🚀',
      club: growth.name,
      reason: `${growth.name}能带来多维度能力提升，适合追求成长的你`,
    })
  }

  const tips = []
  if (profile.specialModes.includes('limited_time')) {
    tips.push('你时间有限，建议优先报名前 1-2 个社团，深度参与比广撒网效果更好')
  }
  if (profile.specialModes.includes('explorer')) {
    tips.push('你还在探索阶段，可以先收藏几个感兴趣的，参加各社团的开放日再做决定')
  }
  if (profile.specialModes.includes('introvert')) {
    tips.push('可以先选一个低社交压力的社团适应，等熟悉了再考虑挑战自我')
  }
  if (tips.length === 0) {
    tips.push('建议报名 2-3 个社团，一个稳妥 + 一个探索 + 一个成长型，这是最优组合')
  }

  return { strategies, tips }
}

/**
 * AI 问答助手
 */
export function answerQuestion(question, club) {
  const qa = {
    '这个社团忙不忙？': `${club.name}的活动频率是${club.activityFrequency}，每周大约需要投入 ${club.weeklyTimeCost}。${club.weeklyTimeCost.includes('1-2') || club.weeklyTimeCost.includes('2-3') ? '总体来说时间投入不算多，不会影响正常学习。' : '时间投入中等偏多，需要合理安排时间。'}`,
    '适合零基础吗？': club.beginnerFriendly
      ? `完全适合！${club.name}对零基础非常友好，会有专门的入门教学和引导，不用担心没有经验。`
      : `${club.name}有一定的技能门槛，建议先了解一些基础知识再加入，但社团也会提供学习资源。`,
    '我比较内向，适合吗？': club.introvertFriendly
      ? `很适合你！${club.name}的社交压力${club.socialPressureLevel === 'low' ? '很低' : '适中'}，氛围${club.atmosphere.slice(0, 8)}，内向同学也能很好地融入。`
      : `${club.name}的活动互动性较强，社交压力偏${club.socialPressureLevel === 'high' ? '高' : '中'}。如果你想挑战自我可以试试，但也有其他更适合内向同学的选择。`,
    '我应该报几个社团？': '建议报 2-3 个社团是最佳数量。一个作为主社团深度参与，一两个作为辅助探索。不建议超过 3 个，否则精力会分散，每个都参与不深。',
  }

  return qa[question] || `关于${club.name}的更多信息，建议你参加社团的招新宣讲会或联系社团负责人了解详情。`
}
