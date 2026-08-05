import { Link, useParams } from 'react-router-dom'
import { useAuth } from '../App'
import { courses } from '../data/courses'
import { getTierInfo, getProgressToNextTier, getNextTier, TIER_CONFIG } from '../lib/points'
import { Award, TrendingUp, BookOpen, ArrowRight } from 'lucide-react'

export default function Dashboard() {
  const { courseId } = useParams()
  const { profile } = useAuth()
  if (!profile) return null

  const activeCourse = courses.find(c => c.id === courseId) || courses[0]
  const courseModules = activeCourse.modules
  const courseLevels = activeCourse.levels

  const tierInfo = getTierInfo(profile.tier)
  const nextTier = getNextTier(profile.tier)
  const progress = getProgressToNextTier(profile.total_points, profile.tier)
  const nextTierInfo = nextTier ? TIER_CONFIG[nextTier] : null

  const passedIds = profile.modules_passed || []
  const coursePassed = courseModules.filter(m => passedIds.includes(m.id)).length

  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-10 py-12 sm:py-16">
      <div className="mb-10 animate-fadeIn">
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
          Hola, {profile.full_name?.split(' ')[0] || 'Estudiante'}
        </h1>
        <p className="text-dark-400 text-base">Continua aprendiendo {activeCourse.title}</p>
      </div>

      {/* Course Selector */}
      <div className="flex gap-3 mb-10 animate-fadeIn" style={{ animationDelay: '0.1s' }}>
        {courses.map((c) => (
          <Link key={c.id} to={`/dashboard/${c.id}`}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeCourse.id === c.id
                ? 'bg-sky-500/15 border border-sky-500/30 text-sky-400 shadow-lg shadow-sky-500/10'
                : 'bg-white/[0.03] border border-white/[0.06] text-dark-400 hover:text-white hover:border-white/[0.12] hover:bg-white/[0.06]'
            }`}>
            <span className="text-lg">{c.icon}</span>
            <span>{c.title}</span>
          </Link>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12 animate-fadeIn" style={{ animationDelay: '0.2s' }}>
        <div className="card-professional p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: tierInfo.color + '15' }}>
              <Award size={20} style={{ color: tierInfo.color }} />
            </div>
            <div>
              <div className="text-xs text-dark-500 uppercase tracking-wider font-medium">Rango</div>
              <div className="font-bold text-base" style={{ color: tierInfo.color }}>{tierInfo.icon} {tierInfo.name}</div>
            </div>
          </div>
          {nextTierInfo && (
            <div>
              <div className="flex justify-between text-xs text-dark-500 mb-2">
                <span>{profile.total_points} pts</span>
                <span>{nextTierInfo.min} pts</span>
              </div>
              <div className="h-2 bg-dark-700/50 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all duration-700 ease-out" style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${tierInfo.color}, ${nextTierInfo.color})` }} />
              </div>
              <div className="text-xs text-dark-500 mt-2 font-medium">{progress}% para {nextTierInfo.name}</div>
            </div>
          )}
          {!nextTierInfo && <div className="text-xs text-dark-500 font-medium">Nivel maximo!</div>}
        </div>
        <div className="card-professional p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-sky-500/10 rounded-xl flex items-center justify-center">
              <TrendingUp size={20} className="text-sky-400" />
            </div>
            <div>
              <div className="text-xs text-dark-500 uppercase tracking-wider font-medium">Puntos Totales</div>
              <div className="text-2xl font-bold text-white">{profile.total_points}</div>
            </div>
          </div>
        </div>
        <div className="card-professional p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center">
              <BookOpen size={20} className="text-emerald-400" />
            </div>
            <div>
              <div className="text-xs text-dark-500 uppercase tracking-wider font-medium">Modulos Aprobados</div>
              <div className="text-2xl font-bold text-white">{coursePassed} / {courseModules.length}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Levels and Modules */}
      {courseLevels.map((level, levelIdx) => {
        const levelModules = courseModules.filter(m => m.level === level.id)
        return (
          <div key={level.id} className="mb-12 animate-slideUp" style={{ animationDelay: `${0.3 + levelIdx * 0.1}s` }}>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xl">{level.icon}</span>
              <div>
                <h2 className="text-lg font-bold text-white">Nivel {level.id}: {level.name}</h2>
                <p className="text-dark-500 text-xs font-medium">{level.subtitle}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {levelModules.map((mod) => (
                <Link key={mod.id} to={`/course/${activeCourse.id}/module/${mod.id}`}
                  className="card-professional p-5 group block">
                  <div className="flex items-start gap-4">
                    <div className="text-2xl shrink-0 mt-1">{mod.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-dark-500 mb-1 tracking-wide font-medium">{mod.weekRange}</div>
                      <h3 className="text-sm font-semibold text-white mb-1.5 group-hover:text-sky-400 transition-colors">{mod.title}</h3>
                      <p className="text-dark-400 text-xs mb-3 leading-relaxed line-clamp-2">{mod.description}</p>
                      <div className="flex items-center gap-3">
                        <span className="text-sky-400 text-xs font-semibold inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                          Ver contenido <ArrowRight size={12} />
                        </span>
                        {passedIds.includes(mod.id) && (
                          <span className="badge-amber text-xs">Aprobado</span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )
      })}

      <div className="card-professional p-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ background: 'linear-gradient(135deg, rgba(14,165,233,0.08), rgba(3,105,161,0.08))', borderColor: 'rgba(14,165,233,0.15)' }}>
        <div>
          <h3 className="text-base font-semibold text-white mb-1">Certificados</h3>
          <p className="text-dark-400 text-sm">Revisa los certificados que has ganado en ambos cursos.</p>
        </div>
        <Link to="/certificates" className="btn-primary whitespace-nowrap">
          <Award size={16} /> Ver Certificados
        </Link>
      </div>
    </div>
  )
}
