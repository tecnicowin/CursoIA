import { useParams, Link } from 'react-router-dom'
import { getCourseByModuleId, courses } from '../data/courses'
import { getModule as getAiModule, modules as aiModules, levels as aiLevels } from '../data/modules'
import { getModule as getCsModule, modules as csModules, levels as csLevels } from '../data/cybersecurityModules'
import { useAuth } from '../App'
import { ArrowLeft, Lock, Clock, FileText, ChevronRight, Download } from 'lucide-react'

const MANUAL_MAP = {
  1: 'modulo1-fundamentos', 2: 'modulo2-automatizacion', 3: 'modulo3-agentes', 4: 'modulo4-no-code',
  5: 'modulo5-automatizacion-avanzada', 6: 'modulo6-n8n', 7: 'modulo7-databases', 8: 'modulo8-apis',
  9: 'modulo9-chatbots', 10: 'modulo10-cursor-bolt', 11: 'modulo11-estrategia', 12: 'modulo12-etica',
  101: 'modulo101-ia-generativa', 102: 'modulo102-ciberseguridad', 103: 'modulo103-ingenieria-social', 104: 'modulo104-politicas-ia',
  105: 'modulo105-analisis-logs', 106: 'modulo106-prompts-amenazas', 107: 'modulo107-respuesta-incidentes', 108: 'modulo108-herramientas-seguridad',
  109: 'modulo109-owasp-llms', 110: 'modulo110-data-poisoning', 111: 'modulo111-bd-vectoriales', 112: 'modulo112-prompt-guardrails',
  113: 'modulo113-amenazas-predictivas', 114: 'modulo114-cumplimiento', 115: 'modulo115-sesgos-ataques', 116: 'modulo116-arquitecturas-seguras'
}

function resolveModule(moduleId) {
  const id = parseInt(moduleId)
  if (id >= 101) return getCsModule(id)
  return getAiModule(id)
}

function resolveModules(moduleId) {
  const id = parseInt(moduleId)
  if (id >= 101) return csModules
  return aiModules
}

function resolveLevels(moduleId) {
  const id = parseInt(moduleId)
  if (id >= 101) return csLevels
  return aiLevels
}

function isLevelUnlocked(levelId, profile, allModules) {
  if (levelId === 1) return true
  const prevModules = allModules.filter(m => m.level === levelId - 1)
  const completed = profile?.modules_completed || 0
  return completed >= prevModules.length
}

export default function ModuleDetail() {
  const { courseId, moduleId } = useParams()
  const mod = resolveModule(moduleId)
  const allModules = resolveModules(moduleId)
  const allLevels = resolveLevels(moduleId)
  const course = getCourseByModuleId(parseInt(moduleId))
  const { profile } = useAuth()

  const coursePrefix = courseId ? `/course/${courseId}` : ''

  if (!mod) return (
    <div className="max-w-4xl mx-auto px-6 lg:px-10 py-16 text-center">
      <div className="text-4xl mb-4">❌</div>
      <h1 className="text-xl font-bold text-white mb-3">Modulo no encontrado</h1>
      <Link to="/dashboard" className="text-sky-400 hover:text-sky-300 text-sm">Volver al Dashboard</Link>
    </div>
  )

  const levelUnlocked = isLevelUnlocked(mod.level, profile, allModules)
  const levelInfo = allLevels.find(l => l.id === mod.level)
  const manualFile = MANUAL_MAP[mod.id] || `modulo${mod.id}`

  if (!levelUnlocked) return (
    <div className="max-w-4xl mx-auto px-6 lg:px-10 py-16 text-center">
      <div className="w-16 h-16 bg-dark-700/50 rounded-2xl flex items-center justify-center mx-auto mb-6">
        <Lock size={28} className="text-dark-500" />
      </div>
      <h1 className="text-xl font-bold text-white mb-3">Nivel Bloqueado</h1>
      <p className="text-dark-400 text-sm mb-6">
        Completa el <span className="text-white font-medium">Nivel {mod.level - 1}</span> para desbloquear {levelInfo?.name || `Nivel ${mod.level}`}.
      </p>
      <Link to="/dashboard" className="text-sky-400 hover:text-sky-300 text-sm">Volver al Dashboard</Link>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-10 py-10">
      <Link to={`${coursePrefix}/dashboard`} className="inline-flex items-center gap-1.5 text-dark-500 hover:text-sky-400 transition-colors mb-8 text-sm">
        <ArrowLeft size={14} /> Volver al Dashboard
      </Link>

      <div className="mb-10 animate-fadeIn">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-3xl">{mod.icon}</span>
          <div>
            <div className="text-xs text-dark-500 tracking-wide font-medium">{course?.icon} {mod.weekRange}</div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">{mod.title}</h1>
          </div>
        </div>
        <p className="text-dark-400 leading-relaxed">{mod.description}</p>
      </div>

      {/* Lessons */}
      <div className="mb-10 animate-slideUp" style={{ animationDelay: '0.1s' }}>
        <h2 className="text-sm font-semibold text-dark-300 uppercase tracking-wider mb-4">Lecciones ({mod.lessons.length})</h2>
        <div className="space-y-3">
          {mod.lessons.map((lesson, idx) => (
            <Link
              key={lesson.id}
              to={`${coursePrefix}/module/${mod.id}/lesson/${lesson.id}`}
              className="card-professional p-5 flex items-center gap-4 group"
            >
              <div className="w-10 h-10 bg-sky-500/10 rounded-xl flex items-center justify-center text-sky-400 font-semibold text-sm shrink-0 group-hover:bg-sky-500/20 transition-colors">
                {idx + 1}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-white group-hover:text-sky-400 transition-colors">{lesson.title}</h3>
                <div className="flex items-center gap-3 text-xs text-dark-500 mt-1.5">
                  <span className="flex items-center gap-1"><Clock size={11} /> ~5 min</span>
                  <span className="flex items-center gap-1"><FileText size={11} /> Lectura</span>
                </div>
              </div>
              <ChevronRight size={16} className="text-dark-600 group-hover:text-sky-400 transition-colors shrink-0" />
            </Link>
          ))}
        </div>
      </div>

      {/* Quiz */}
      <div className="card-professional p-6 mb-5 animate-slideUp" style={{ animationDelay: '0.2s' }}>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center text-lg shrink-0">📝</div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-white mb-1">Quiz del Modulo</h3>
            <p className="text-dark-400 text-xs">Pon a prueba tus conocimientos. Necesitas 70% para aprobar.</p>
          </div>
          <Link to={`${coursePrefix}/module/${mod.id}/quiz`} className="bg-amber-500/90 hover:bg-amber-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap">
            Tomar Quiz
          </Link>
        </div>
      </div>

      {/* Manual */}
      <div className="card-professional p-6 animate-slideUp" style={{ animationDelay: '0.3s' }}>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-lg shrink-0">📄</div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-white mb-1">Manual del Modulo</h3>
            <p className="text-dark-400 text-xs">Descarga el material de estudio para consulta offline.</p>
          </div>
          <a href={`/manuals/${manualFile}.txt`} download className="bg-blue-500/90 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap flex items-center gap-1.5">
            <Download size={14} /> Descargar
          </a>
        </div>
      </div>
    </div>
  )
}
