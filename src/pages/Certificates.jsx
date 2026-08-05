import { useAuth } from '../App'
import { modules } from '../data/modules'
import { getTierInfo } from '../lib/points'
import { downloadCertificate } from '../lib/pdfGenerator'
import { Award, Download, Lock } from 'lucide-react'

export default function Certificates() {
  const { profile } = useAuth()
  if (!profile) return null

  const earnedModules = modules.map(mod => ({
    ...mod,
    hasPassed: profile.modules_passed?.includes(mod.id) || false
  }))

  const totalCerts = earnedModules.filter(m => m.hasPassed).length

  function handleDownload(mod) {
    downloadCertificate(profile.full_name || 'Estudiante', mod.title, profile.tier, profile.total_points, mod.level)
  }

  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-10 py-12">
      <div className="mb-10">
        <h1 className="text-xl sm:text-2xl font-bold text-white mb-2">Mis Certificados</h1>
        <p className="text-dark-400 text-sm">Certificados ganados al completar modulos y aprobar quizzes.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-5 text-center">
          <div className="text-2xl font-bold text-primary-400 mb-1">{totalCerts}</div>
          <div className="text-dark-500 text-xs">Obtenidos</div>
        </div>
        <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-5 text-center">
          <div className="text-2xl font-bold text-white mb-1">{modules.length}</div>
          <div className="text-dark-500 text-xs">Modulos</div>
        </div>
        <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-5 text-center">
          <div className="text-2xl font-bold mb-1" style={{ color: getTierInfo(profile.tier).color }}>
            {getTierInfo(profile.tier).icon}
          </div>
          <div className="text-dark-500 text-xs">{getTierInfo(profile.tier).name}</div>
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {earnedModules.map((mod) => (
          <div key={mod.id} className={`bg-white/[0.03] border rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 ${
            mod.hasPassed ? 'border-amber-500/20' : 'border-white/[0.06]'
          }`}>
            <div className="text-2xl shrink-0">{mod.icon}</div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-white mb-0.5">{mod.title}</h3>
              <div className="text-dark-500 text-xs">{mod.weekRange}</div>
              {mod.hasPassed && (
                <div className="flex items-center gap-1 text-amber-400 text-xs mt-1">
                  <Award size={11} /> Quiz aprobado
                </div>
              )}
            </div>
            {mod.hasPassed ? (
              <button onClick={() => handleDownload(mod)} className="bg-amber-500/90 hover:bg-amber-500 text-white px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap flex items-center gap-1.5">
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

      <div className="mt-10 bg-white/[0.02] border border-white/[0.05] rounded-xl p-6">
        <h3 className="text-sm font-semibold text-white mb-3">Como obtener certificados?</h3>
        <ol className="text-dark-400 text-sm space-y-2">
          <li className="flex gap-2"><span className="text-primary-400 font-semibold">1.</span> Completa todas las lecciones de un modulo</li>
          <li className="flex gap-2"><span className="text-primary-400 font-semibold">2.</span> Pasa el quiz con al menos 70%</li>
          <li className="flex gap-2"><span className="text-primary-400 font-semibold">3.</span> Descarga tu certificado en PDF</li>
        </ol>
      </div>
    </div>
  )
}
