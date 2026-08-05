import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Zap, Shield, Award } from 'lucide-react'
import { levels as aiLevels, modules as aiModules } from '../data/modules'
import { levels as csLevels, modules as csModules } from '../data/cybersecurityModules'

const features = [
  { icon: <Sparkles size={22} />, title: 'Aprende Sin Codigo', desc: 'Domina herramientas de IA sin escribir una linea de codigo.', color: '#0ea5e9' },
  { icon: <Zap size={22} />, title: 'Automatiza Todo', desc: 'Conecta apps y deja que la IA trabaje por ti 24/7.', color: '#f59e0b' },
  { icon: <Shield size={22} />, title: 'Ciberseguridad', desc: 'Protege sistemas y datos con IA de nivel empresarial.', color: '#10b981' },
  { icon: <Award size={22} />, title: 'Certificacion', desc: 'Obtien certificados validos al aprobar cada nivel.', color: '#8b5cf6' }
]

const tiers = [
  { name: 'Bronce', range: '0-199 pts', color: '#CD7F32', icon: '🥉' },
  { name: 'Plata', range: '200-499 pts', color: '#C0C0C0', icon: '🥈' },
  { name: 'Oro', range: '500-999 pts', color: '#FFD700', icon: '🥇' },
  { name: 'Diamante', range: '1000+ pts', color: '#B9F2FF', icon: '💎' }
]

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-sky-500/5 via-transparent to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-sky-500/5 rounded-full blur-3xl" />
        <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-32 text-center">
          <div className="mb-8 animate-fadeIn">
            <img src="/logo-full.svg" alt="IA No-code" className="h-16 sm:h-20 mx-auto" />
          </div>
          <div className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-500/20 rounded-full px-5 py-2 mb-10 animate-fadeIn" style={{ animationDelay: '0.1s' }}>
            <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" />
            <span className="text-sky-400 text-xs font-semibold tracking-wider uppercase">Plataforma de Aprendizaje IA</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight animate-fadeIn" style={{ animationDelay: '0.2s' }}>
            Domina la{' '}
            <span className="gradient-text">Inteligencia Artificial</span>
            <br />
            <span className="text-dark-300 text-3xl sm:text-4xl lg:text-5xl font-bold">Sin Escribir Codigo</span>
          </h1>
          <p className="text-base sm:text-lg text-center max-w-xl mx-auto mb-12 leading-relaxed text-sky-400 font-medium animate-fadeIn" style={{ animationDelay: '0.3s' }}>
            Dos carreras completas: IA No-code y Ciberseguridad con IA. Aprende a tu ritmo con proyectos reales.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeIn" style={{ animationDelay: '0.4s' }}>
            <Link to="/register" className="btn-primary text-base px-8 py-3.5 shadow-lg shadow-sky-500/20 hover:shadow-sky-500/40">
              Empezar Gratis <ArrowRight size={18} />
            </Link>
            <a href="#cursos" className="btn-secondary text-base px-8 py-3.5">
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
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <div key={i} className="card-professional p-6 group cursor-default" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all group-hover:scale-110" style={{ backgroundColor: f.color + '15', color: f.color }}>
                  {f.icon}
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-dark-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2 Courses */}
      <section id="cursos" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">2 Carreras Completas</h2>
            <p className="text-dark-400 max-w-lg mx-auto">Elige tu camino o toma ambos.</p>
          </div>

          {/* AI Course */}
          <div className="mb-16">
            <div className="relative rounded-2xl overflow-hidden mb-6 h-64 sm:h-80 lg:h-96 group">
              <img src="/hero-nocode.jpg" alt="Programacion sin codigo" className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/95 via-gray-950/30 to-transparent" />
              <div className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg">
                <img src="/logo-icon.svg" alt="IA" className="h-6 w-6" />
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="badge-primary mb-3 inline-flex">3 Niveles · 24 Semanas</div>
                <h3 className="text-xl sm:text-2xl font-bold text-white drop-shadow-lg">IA No-code: Especialista en Vibe Coding</h3>
              </div>
            </div>
            <p className="text-dark-300 text-sm mb-6 leading-relaxed max-w-2xl">Domina la Inteligencia Artificial sin escribir codigo. Desde fundamentos hasta liderazgo corporativo.</p>
            <div className="space-y-4">
              {aiLevels.map((level) => {
                const levelModules = aiModules.filter(m => m.level === level.id)
                return (
                  <div key={level.id} className="card-professional p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-2xl">{level.icon}</span>
                      <div>
                        <h4 className="font-bold text-white">Nivel {level.id}: {level.name}</h4>
                        <p className="text-dark-400 text-xs">{level.subtitle} · {level.weeks}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {levelModules.map((mod) => (
                        <div key={mod.id} className="flex items-center gap-3 bg-white/[0.02] rounded-xl p-3 border border-white/[0.04]">
                          <span className="text-lg">{mod.icon}</span>
                          <span className="text-sm text-dark-200 font-medium">{mod.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Divider */}
          <div className="section-divider">
            <span className="text-dark-500 text-xs tracking-widest uppercase font-medium">Separator</span>
          </div>

          {/* Cybersecurity Course */}
          <div>
            <div className="relative rounded-2xl overflow-hidden mb-6 h-64 sm:h-80 lg:h-96 group">
              <img src="/hero-cyberseguridad.jpg" alt="Ciberseguridad con IA" className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/95 via-gray-950/30 to-transparent" />
              <div className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg">
                <img src="/logo-icon.svg" alt="IA" className="h-6 w-6" />
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="badge-success mb-3 inline-flex">4 Niveles · 32 Semanas</div>
                <h3 className="text-xl sm:text-2xl font-bold text-white drop-shadow-lg">Ciberseguridad con IA</h3>
              </div>
            </div>
            <p className="text-dark-300 text-sm mb-6 leading-relaxed max-w-2xl">Protege sistemas y datos con Inteligencia Artificial. Desde fundamentos de seguridad hasta gobernanza corporativa.</p>
            <div className="space-y-4">
              {csLevels.map((level) => {
                const levelModules = csModules.filter(m => m.level === level.id)
                return (
                  <div key={level.id} className="card-professional p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-2xl">{level.icon}</span>
                      <div>
                        <h4 className="font-bold text-white">Nivel {level.id}: {level.name}</h4>
                        <p className="text-dark-400 text-xs">{level.subtitle} · {level.weeks}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {levelModules.map((mod) => (
                        <div key={mod.id} className="flex items-center gap-3 bg-white/[0.02] rounded-xl p-3 border border-white/[0.04]">
                          <span className="text-lg">{mod.icon}</span>
                          <span className="text-sm text-dark-200 font-medium">{mod.title}</span>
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
            {tiers.map((t, i) => (
              <div key={t.name} className="card-professional p-6 text-center cursor-default" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="text-4xl mb-4">{t.icon}</div>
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
          <div className="card-professional p-10 sm:p-12" style={{ background: 'linear-gradient(135deg, rgba(14,165,233,0.08), rgba(3,105,161,0.08))', borderColor: 'rgba(14,165,233,0.15)' }}>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Listo para Empezar?</h2>
            <p className="text-dark-400 mb-8">Unete y transforma tu carrera con habilidades de IA y Ciberseguridad.</p>
            <Link to="/register" className="btn-primary text-base px-8 py-3.5 shadow-lg shadow-sky-500/20 hover:shadow-sky-500/40">
              Comenzar Ahora <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.05] py-8 px-6 text-center text-dark-500 text-sm">
        Desarrollado por <span className="text-dark-400 font-medium">Tecnicowin 2018 C.A.</span> J-411824518
      </footer>
    </div>
  )
}
