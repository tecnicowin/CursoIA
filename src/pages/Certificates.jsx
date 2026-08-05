import { useAuth } from '../App'
import { courses } from '../data/courses'
import { getTierInfo } from '../lib/points'
import { downloadCertificate } from '../lib/pdfGenerator'
import { Award, Download, Lock } from 'lucide-react'

export default function Certificates() {
  const { profile } = useAuth()
  if (!profile) return null

  const passedIds = profile.modules_passed || []

  function handleDownload(mod, courseId) {
    downloadCertificate(profile.full_name || 'Estudiante', mod.title, profile.tier, profile.total_points, mod.level, courseId)
  }

  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-10 py-12">
      <div className="mb-10 animate-fadeIn">
        <h1 className="text-xl sm:text-2xl font-bold text-white mb-2">Mis Certificados</h1>
        <p className="text-dark-400 text-sm">Certificados ganados al completar modulos y aprobar quizzes en ambos cursos.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-10 animate-fadeIn" style={{ animationDelay: '0.1s' }}>
        <div className="card-professional p-5 text-center">
          <div className="text-2xl font-bold text-sky-400 mb-1">{passedIds.length}</div>
          <div className="text-dark-500 text-xs font-medium">Obtenidos</div>
        </div>
        <div className="card-professional p-5 text-center">
          <div className="text-2xl font-bold text-white mb-1">{courses[0].modules.length + courses[1].modules.length}</div>
          <div className="text-dark-500 text-xs font-medium">Modulos Total</div>
        </div>
        <div className="card-professional p-5 text-center">
          <div className="text-2xl font-bold mb-1" style={{ color: getTierInfo(profile.tier).color }}>
            {getTierInfo(profile.tier).icon}
          </div>
          <div className="text-dark-500 text-xs font-medium">{getTierInfo(profile.tier).name}</div>
        </div>
      </div>

      {/* Courses */}
      {courses.map((course, courseIdx) => {
        const courseModules = course.modules.map(mod => ({
          ...mod,
          hasPassed: passedIds.includes(mod.id)
        }))
        const passedCount = courseModules.filter(m => m.hasPassed).length

        return (
          <div key={course.id} className="mb-10 animate-slideUp" style={{ animationDelay: `${0.2 + courseIdx * 0.1}s` }}>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xl">{course.icon}</span>
              <div>
                <h2 className="text-lg font-bold text-white">{course.title}</h2>
                <p className="text-dark-500 text-xs font-medium">{passedCount} / {courseModules.length} certificados obtenidos</p>
              </div>
            </div>
            <div className="space-y-3">
              {courseModules.map((mod) => (
                <div key={mod.id} className={`card-professional p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 ${
                  mod.hasPassed ? 'border-amber-500/20' : ''
                }`}>
                  <div className="text-2xl shrink-0">{mod.icon}</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-white mb-1">{mod.title}</h3>
                    <div className="text-dark-500 text-xs font-medium">{mod.weekRange}</div>
                    {mod.hasPassed && (
                      <div className="flex items-center gap-1 text-amber-400 text-xs mt-1.5 font-medium">
                        <Award size={11} /> Quiz aprobado
                      </div>
                    )}
                  </div>
                  {mod.hasPassed ? (
                    <button onClick={() => handleDownload(mod, course.id)} className="bg-amber-500/90 hover:bg-amber-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap flex items-center gap-1.5">
                      <Download size={13} /> Descargar
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5 text-dark-600 text-xs">
                      <Lock size={13} /> Pendiente
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )
      })}

      <div className="card-professional p-6 animate-slideUp" style={{ animationDelay: '0.4s' }}>
        <h3 className="text-sm font-semibold text-white mb-3">Como obtener certificados?</h3>
        <ol className="text-dark-400 text-sm space-y-2">
          <li className="flex gap-2"><span className="text-sky-400 font-semibold">1.</span> Completa todas las lecciones de un modulo</li>
          <li className="flex gap-2"><span className="text-sky-400 font-semibold">2.</span> Pasa el quiz con al menos 70%</li>
          <li className="flex gap-2"><span className="text-sky-400 font-semibold">3.</span> Descarga tu certificado en PDF</li>
        </ol>
      </div>
    </div>
  )
}
