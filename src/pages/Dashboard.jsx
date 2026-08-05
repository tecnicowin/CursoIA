import { Link } from 'react-router-dom'
import { useAuth } from '../App'
import { modules, levels } from '../data/modules'
import { getTierInfo, getProgressToNextTier, getNextTier, TIER_CONFIG } from '../lib/points'
import { Award, TrendingUp, BookOpen, ArrowRight, ChevronRight } from 'lucide-react'

export default function Dashboard() {
  const { profile } = useAuth()
  if (!profile) return null

  const tierInfo = getTierInfo(profile.tier)
  const nextTier = getNextTier(profile.tier)
  const progress = getProgressToNextTier(profile.total_points, profile.tier)
  const nextTierInfo = nextTier ? TIER_CONFIG[nextTier] : null

  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-10 py-12 sm:py-16">
      <div className="mb-12">
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
          Hola, {profile.full_name?.split(' ')[0] || 'Estudiante'}
        </h1>
        <p className="text-dark-400 text-base">Continua aprendiendo Inteligencia Artificial</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
        <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: tierInfo.color + '15' }}>
              <Award size={18} style={{ color: tierInfo.color }} />
            </div>
            <div>
              <div className="text-xs text-dark-500 uppercase tracking-wide">Nivel</div>
              <div className="font-semibold text-sm" style={{ color: tierInfo.color }}>{tierInfo.icon} {tierInfo.name}</div>
            </div>
          </div>
          {nextTierInfo && (
            <div>
              <div className="flex justify-between text-xs text-dark-500 mb-1.5">
                <span>{profile.total_points} pts</span>
                <span>{nextTierInfo.min} pts</span>
              </div>
              <div className="h-1.5 bg-dark-700/50 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${tierInfo.color}, ${nextTierInfo.color})` }} />
              </div>
              <div className="text-xs text-dark-500 mt-1.5">{progress}% para {nextTierInfo.name}</div>
            </div>
          )}
          {!nextTierInfo && <div className="text-xs text-dark-500">Nivel maximo!</div>}
        </div>
        <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-500/10 rounded-xl flex items-center justify-center">
              <TrendingUp size={18} className="text-primary-400" />
            </div>
            <div>
              <div className="text-xs text-dark-500 uppercase tracking-wide">Puntos</div>
              <div className="text-2xl font-bold text-white">{profile.total_points}</div>
            </div>
          </div>
        </div>
        <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center">
              <BookOpen size={18} className="text-emerald-400" />
            </div>
            <div>
              <div className="text-xs text-dark-500 uppercase tracking-wide">Modulos</div>
              <div className="text-2xl font-bold text-white">{profile.modules_completed || 0} / {modules.length}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Levels and Modules */}
      {levels.map((level) => {
        const levelModules = modules.filter(m => m.level === level.id)
        return (
          <div key={level.id} className="mb-10">
            <div className="flex items-center gap-2 mb-5">
              <span className="text-xl">{level.icon}</span>
              <div>
                <h2 className="text-lg font-semibold text-white">Nivel {level.id}: {level.name}</h2>
                <p className="text-dark-500 text-xs">{level.subtitle}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {levelModules.map((mod) => (
                <Link key={mod.id} to={`/module/${mod.id}`}
                  className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-5 hover:border-white/[0.12] transition-colors group block">
                  <div className="flex items-start gap-4">
                    <div className="text-2xl shrink-0">{mod.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-dark-500 mb-1 tracking-wide">{mod.weekRange}</div>
                      <h3 className="text-sm font-semibold text-white mb-1 group-hover:text-primary-400 transition-colors">{mod.title}</h3>
                      <p className="text-dark-400 text-xs mb-2 leading-relaxed">{mod.description}</p>
                      <span className="text-primary-400 text-xs font-medium inline-flex items-center gap-1">
                        Ver contenido <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )
      })}

      <div className="bg-primary-500/10 border border-primary-500/20 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-white mb-1">Certificados</h3>
          <p className="text-dark-400 text-sm">Revisa los certificados que has ganado.</p>
        </div>
        <Link to="/certificates" className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap flex items-center gap-2">
          <Award size={16} /> Ver Certificados
        </Link>
      </div>
    </div>
  )
}
