import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { levels as aiLevels, modules as aiModules } from '../data/modules'
import { levels as csLevels, modules as csModules } from '../data/cybersecurityModules'

const features = [
  { icon: '🧠', title: 'Aprende Sin Codigo', desc: 'Domina herramientas de IA sin escribir codigo.' },
  { icon: '⚡', title: 'Automatiza Todo', desc: 'Conecta apps y deja que la IA trabaje por ti.' },
  { icon: '🛡️', title: 'Ciberseguridad', desc: 'Protege sistemas con IA y seguridad avanzada.' },
  { icon: '🚀', title: 'Certificacion', desc: 'Obtien certificados al aprobar cada nivel.' }
]

const tiers = [
  { name: 'Bronce', range: '0-199 pts', color: '#CD7F32', icon: '🥉' },
  { name: 'Plata', range: '200-499 pts', color: '#C0C0C0', icon: '🥈' },
  { name: 'Oro', range: '500-999 pts', color: '#FFD700', icon: '🥇' },
  { name: 'Diamante', range: '1000+ pts', color: '#B9F2FF', icon: '💎' }
]

const courseColors = {
  ai: { from: '#1a5276', to: '#48c9b0' },
  cybersecurity: { from: '#065f46', to: '#10b981' }
}

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#48c9b0]/5 via-transparent to-transparent" />
        <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-28 text-center">
          <div className="mb-8">
            <img src="/logo-full.svg" alt="IA No-code" className="h-16 sm:h-20 mx-auto" />
          </div>
          <div className="inline-flex items-center gap-2 bg-[#48c9b0]/10 border border-[#48c9b0]/20 rounded-full px-4 py-1.5 mb-8">
            <span className="w-1.5 h-1.5 bg-[#48c9b0] rounded-full animate-pulse" />
            <span className="text-[#48c9b0] text-xs font-medium tracking-wide uppercase">Plataforma de Aprendizaje IA</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
            Domina la{' '}
            <span className="bg-gradient-to-r from-[#48c9b0] to-[#1a5276] bg-clip-text text-transparent">Inteligencia Artificial</span>
            <br />
            <span className="text-dark-300 text-3xl sm:text-4xl lg:text-5xl font-semibold">Sin Escribir Codigo</span>
          </h1>
          <p className="text-base sm:text-lg text-center max-w-xl mx-auto mb-10 leading-relaxed text-[#48c9b0] font-medium">
            Dos carreras completas: IA No-code y Ciberseguridad con IA. Aprende a tu ritmo con proyectos reales.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="bg-gradient-to-r from-[#1a5276] to-[#48c9b0] hover:opacity-90 text-white px-8 py-3.5 rounded-xl text-base font-semibold transition-all hover:scale-[1.02] flex items-center justify-center gap-2 shadow-lg shadow-[#48c9b0]/20">
              Empezar Gratis <ArrowRight size={18} />
            </Link>
            <a href="#cursos" className="border border-dark-600 hover:border-dark-400 text-dark-300 px-8 py-3.5 rounded-xl text-base font-medium transition-colors">
              Ver Cursos
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Que Aprenderas</h2>
            <p className="text-dark-400 max-w-lg mx-auto">Dos carreras completas con proyectos reales desde la primera semana.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <div key={i} className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 hover:border-[#48c9b0]/30 transition-colors">
                <div className="text-2xl mb-4">{f.icon}</div>
                <h3 className="text-base font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-dark-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2 Courses */}
      <section id="cursos" className="py-24 px-6 bg-white/[0.01]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">2 Carreras Completas</h2>
            <p className="text-dark-400 max-w-lg mx-auto">Elige tu camino o toma ambos.</p>
          </div>

          {/* AI Course */}
          <div className="mb-16">
            <div className="relative rounded-2xl overflow-hidden mb-6 h-64 sm:h-80 lg:h-96">
              <img src="/hero-nocode.jpg" alt="Programacion sin codigo" className="w-full h-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-dark-950/20 to-transparent" />
              <img src="/logo-badge.svg" alt="IA No-code" className="absolute top-4 right-4 w-10 h-10 rounded-lg shadow-lg" />
              <div className="absolute bottom-5 left-6">
                <h3 className="text-xl sm:text-2xl font-bold text-white drop-shadow-lg">IA No-code: Especialista en Vibe Coding</h3>
                <p className="text-dark-200 text-sm drop-shadow mt-1">3 niveles · 12 modulos · 36 lecciones · 24 semanas</p>
              </div>
            </div>
            <p className="text-dark-300 text-sm mb-6 leading-relaxed max-w-2xl">Domina la Inteligencia Artificial sin escribir codigo. Desde fundamentos hasta liderazgo corporativo.</p>
            <div className="space-y-4">
              {aiLevels.map((level) => {
                const levelModules = aiModules.filter(m => m.level === level.id)
                return (
                  <div key={level.id} className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xl">{level.icon}</span>
                      <div>
                        <h4 className="font-bold" style={{ color: level.color }}>Nivel {level.id}: {level.name}</h4>
                        <p className="text-dark-400 text-xs">{level.subtitle} · {level.weeks}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {levelModules.map((mod) => (
                        <div key={mod.id} className="flex items-center gap-2 bg-white/[0.02] rounded-lg p-2.5">
                          <span>{mod.icon}</span>
                          <span className="text-sm text-dark-200">{mod.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <span className="text-dark-500 text-xs tracking-widest uppercase">Separator</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>

          {/* Cybersecurity Course */}
          <div>
            <div className="relative rounded-2xl overflow-hidden mb-6 h-64 sm:h-80 lg:h-96">
              <img src="/hero-cyberseguridad.jpg" alt="Ciberseguridad con IA" className="w-full h-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-dark-950/20 to-transparent" />
              <img src="/logo-badge.svg" alt="IA No-code" className="absolute top-4 right-4 w-10 h-10 rounded-lg shadow-lg" />
              <div className="absolute bottom-5 left-6">
                <h3 className="text-xl sm:text-2xl font-bold text-white drop-shadow-lg">Ciberseguridad con IA</h3>
                <p className="text-dark-200 text-sm drop-shadow mt-1">4 niveles · 16 modulos · 48 lecciones · 32 semanas</p>
              </div>
            </div>
            <p className="text-dark-300 text-sm mb-6 leading-relaxed max-w-2xl">Protege sistemas y datos con Inteligencia Artificial. Desde fundamentos de seguridad hasta gobernanza corporativa.</p>
            <div className="space-y-4">
              {csLevels.map((level) => {
                const levelModules = csModules.filter(m => m.level === level.id)
                return (
                  <div key={level.id} className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xl">{level.icon}</span>
                      <div>
                        <h4 className="font-bold" style={{ color: level.color }}>Nivel {level.id}: {level.name}</h4>
                        <p className="text-dark-400 text-xs">{level.subtitle} · {level.weeks}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {levelModules.map((mod) => (
                        <div key={mod.id} className="flex items-center gap-2 bg-white/[0.02] rounded-lg p-2.5">
                          <span>{mod.icon}</span>
                          <span className="text-sm text-dark-200">{mod.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Gamification */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Sistema de Niveles</h2>
            <p className="text-dark-400 max-w-lg mx-auto">Gana puntos completando lecciones y quizzes en ambos cursos.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {tiers.map((t) => (
              <div key={t.name} className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 text-center hover:scale-[1.02] transition-transform">
                <div className="text-3xl mb-3">{t.icon}</div>
                <h3 className="text-base font-bold mb-1" style={{ color: t.color }}>{t.name}</h3>
                <div className="text-dark-400 text-sm">{t.range}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Listo para Empezar?</h2>
          <p className="text-dark-400 mb-8">Unete y transforma tu carrera con habilidades de IA y Ciberseguridad.</p>
          <Link to="/register" className="inline-flex items-center gap-2 bg-gradient-to-r from-[#1a5276] to-[#48c9b0] hover:opacity-90 text-white px-8 py-3.5 rounded-xl text-base font-semibold transition-all hover:scale-[1.02] shadow-lg shadow-[#48c9b0]/20">
            Comenzar Ahora <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/[0.05] py-8 px-6 text-center text-dark-500 text-sm">
        Desarrollado por <span className="text-dark-400 font-medium">Tecnicowin 2018 C.A.</span> J-411824518
      </footer>
    </div>
  )
}
