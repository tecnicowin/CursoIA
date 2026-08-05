export const TIER_CONFIG = {
  bronce: { name: 'Bronce', min: 0, max: 199, color: '#CD7F32', icon: '🥉' },
  plata: { name: 'Plata', min: 200, max: 499, color: '#C0C0C0', icon: '🥈' },
  oro: { name: 'Oro', min: 500, max: 999, color: '#FFD700', icon: '🥇' },
  diamante: { name: 'Diamante', min: 1000, max: Infinity, color: '#B9F2FF', icon: '💎' }
}

export const POINTS = {
  LESSON_COMPLETE: 10,
  QUIZ_PASS: 50,
  QUIZ_PERFECT: 100,
  MODULE_COMPLETE: 200,
  MANUAL_DOWNLOAD: 5
}

export function calculateTier(totalPoints) {
  if (totalPoints >= 1000) return 'diamante'
  if (totalPoints >= 500) return 'oro'
  if (totalPoints >= 200) return 'plata'
  return 'bronce'
}

export function getTierInfo(tier) {
  return TIER_CONFIG[tier] || TIER_CONFIG.bronce
}

export function getNextTier(tier) {
  const tiers = ['bronce', 'plata', 'oro', 'diamante']
  const idx = tiers.indexOf(tier)
  return idx < tiers.length - 1 ? tiers[idx + 1] : null
}

export function getProgressToNextTier(totalPoints, currentTier) {
  const nextTier = getNextTier(currentTier)
  if (!nextTier) return 100
  const current = TIER_CONFIG[currentTier]
  const next = TIER_CONFIG[nextTier]
  const range = next.min - current.min
  const progress = totalPoints - current.min
  return Math.min(100, Math.round((progress / range) * 100))
}
