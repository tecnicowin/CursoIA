import { useParams, Link } from 'react-router-dom'
import { getModule, modules, levels } from '../data/modules'
import { useAuth } from '../App'
import { ArrowLeft, Lock, BookOpen, Clock, FileText, ChevronRight, Download } from 'lucide-react'

function isLevelUnlocked(levelId, profile) {
  if (levelId === 1) return true
  const prevModules = modules.filter(m => m.level === levelId - 1)
  const completed = profile?.modules_completed || 0
  return completed >= prevModules.length
}

export default function ModuleDetail() {
  const { moduleId } = useParams()
  const mod = getModule(moduleId)
  const { profile } = useAuth()

  if (!mod) return (
      <div className="max-w-4xl mx-auto px-6 lg:px-10 py-16 text-center">
      <div className="text-4xl mb-4">❌</div>
      <h1 className="text-xl font-bold text-white mb-3">Modulo no encontrado</h1>
      <Link to="/dashboard" className="text-primary-400 hover:text-primary-300 text-sm">Volver al Dashboard</Link>
    </div>
  )

  const levelUnlocked = isLevelUnlocked(mod.level, profile)
  const levelInfo = levels.find(l => l.id === mod.level)

  if (!levelUnlocked) return (
      <div className="max-w-4xl mx-auto px-6 lg:px-10 py-16 text-center">
      <div className="w-16 h-16 bg-dark-700/50 rounded-2xl flex items-center justify-center mx-auto mb-6">
        <Lock size={28} className="text-dark-500" />
      </div>
      <h1 className="text-xl font-bold text-white mb-3">Nivel Bloqueado</h1>
      <p className="text-dark-400 text-sm mb-6">
        Completa el <span className="text-white font-medium">Nivel {mod.level - 1}</span> para desbloquear {levelInfo?.name || `Nivel ${mod.level}`}.
      </p>
      <Link to="/dashboard" className="text-primary-400 hover:text-primary-300 text-sm">Volver al Dashboard</Link>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-10 py-10">
      <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-dark-500 hover:text-primary-400 transition-colors mb-8 text-sm">
        <ArrowLeft size={14} /> Volver al Dashboard
      </Link>

      <div className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-3xl">{mod.icon}</span>
          <div>
            <div className="text-xs text-dark-500 tracking-wide">{mod.weekRange}</div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">{mod.title}</h1>
          </div>
        </div>
        <p className="text-dark-400 leading-relaxed">{mod.description}</p>
      </div>

      {/* Lessons */}
      <div className="mb-10">
        <h2 className="text-sm font-semibold text-dark-300 uppercase tracking-wider mb-4">Lecciones ({mod.lessons.length})</h2>
        <div className="space-y-3">
          {mod.lessons.map((lesson, idx) => (
            <Link
              key={lesson.id}
              to={`/module/${mod.id}/lesson/${lesson.id}`}
              className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-5 flex items-center gap-4 hover:border-white/[0.12] transition-colors group"
            >
              <div className="w-9 h-9 bg-primary-500/10 rounded-lg flex items-center justify-center text-primary-400 font-semibold text-sm shrink-0">
                {idx + 1}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-white group-hover:text-primary-400 transition-colors">{lesson.title}</h3>
                <div className="flex items-center gap-3 text-xs text-dark-500 mt-1">
                  <span className="flex items-center gap-1"><Clock size={11} /> ~5 min</span>
                  <span className="flex items-center gap-1"><FileText size={11} /> Lectura</span>
                </div>
              </div>
              <ChevronRight size={16} className="text-dark-600 group-hover:text-primary-400 transition-colors shrink-0" />
            </Link>
          ))}
        </div>
      </div>

      {/* Quiz */}
      <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 mb-5">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 bg-amber-500/10 rounded-xl flex items-center justify-center text-lg shrink-0">📝</div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-white mb-0.5">Quiz del Modulo</h3>
            <p className="text-dark-400 text-xs">Pon a prueba tus conocimientos. Necesitas 70% para aprobar.</p>
          </div>
          <Link to={`/module/${mod.id}/quiz`} className="bg-amber-500/90 hover:bg-amber-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap">
            Tomar Quiz
          </Link>
        </div>
      </div>

      {/* Manual */}
      <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 bg-blue-500/10 rounded-xl flex items-center justify-center text-lg shrink-0">📄</div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-white mb-0.5">Manual del Modulo</h3>
            <p className="text-dark-400 text-xs">Descarga el material de estudio para consulta offline.</p>
          </div>
          <a href={`/manuals/modulo${mod.id}-fundamentos.txt`} download className="bg-blue-500/90 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap flex items-center gap-1.5">
            <Download size={14} /> PDF
          </a>
        </div>
      </div>
    </div>
  )
}
