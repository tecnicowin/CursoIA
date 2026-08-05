import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { levels, modules } from '../data/modules'

const features = [
  { icon: '🧠', title: 'Aprende Sin Codigo', desc: 'Domina herramientas de IA sin escribir codigo.' },
  { icon: '⚡', title: 'Automatiza Todo', desc: 'Conecta apps y deja que la IA trabaje por ti.' },
  { icon: '🤖', title: 'Crea Chatbots', desc: 'Asistentes virtuales para cualquier negocio.' },
  { icon: '🚀', title: 'Lanza Apps', desc: 'Aplicaciones completas con interfaces visuales.' }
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
        <div className="absolute inset-0 bg-gradient-to-b from-[#48c9b0]/5 via-transparent to-transparent" />
        <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-28 text-center">
          <div className="mb-8">
            <img src="/logo-full.svg" alt="IA No-code" className="h-16 sm:h-20 mx-auto" />
          </div>
          <div className="inline-flex items-center gap-2 bg-[#48c9b0]/10 border border-[#48c9b0]/20 rounded-full px-4 py-1.5 mb-8">
            <span className="w-1.5 h-1.5 bg-[#48c9b0] rounded-full animate-pulse" />
            <span className="text-[#48c9b0] text-xs font-medium tracking-wide uppercase">24 Semanas de Estudio</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
            Domina la{' '}
            <span className="bg-gradient-to-r from-[#48c9b0] to-[#1a5276] bg-clip-text text-transparent">Inteligencia Artificial</span>
            <br />
            <span className="text-dark-300 text-3xl sm:text-4xl lg:text-5xl font-semibold">Sin Escribir Codigo</span>
          </h1>
          <p className="text-base sm:text-lg text-dark-400 max-w-xl mx-auto mb-10 leading-relaxed">
            3 niveles de aprendizaje progresivo. Desde fundamentos hasta liderazgo corporativo de IA.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="bg-gradient-to-r from-[#1a5276] to-[#48c9b0] hover:opacity-90 text-white px-8 py-3.5 rounded-xl text-base font-semibold transition-all hover:scale-[1.02] flex items-center justify-center gap-2 shadow-lg shadow-[#48c9b0]/20">
              Empezar Gratis <ArrowRight size={18} />
            </Link>
            <a href="#niveles" className="border border-dark-600 hover:border-dark-400 text-dark-300 px-8 py-3.5 rounded-xl text-base font-medium transition-colors">
              Ver Programa
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Que Aprenderas</h2>
            <p className="text-dark-400 max-w-lg mx-auto">Desde fundamentos hasta liderazgo corporativo de IA.</p>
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

      {/* 3 Levels */}
      <section id="niveles" className="py-24 px-6 bg-white/[0.01]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">3 Niveles de Aprendizaje</h2>
            <p className="text-dark-400 max-w-lg mx-auto">Progresion completa de basico a experto corporativo.</p>
          </div>
          <div className="space-y-6">
            {levels.map((level) => {
              const levelModules = modules.filter(m => m.level === level.id)
              return (
                <div key={level.id} className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 sm:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">{level.icon}</span>
                    <div>
                      <h3 className="text-lg font-bold" style={{ color: level.color }}>Nivel {level.id}: {level.name}</h3>
                      <p className="text-dark-400 text-sm">{level.subtitle} · {level.weeks}</p>
                    </div>
                  </div>
                  <p className="text-dark-300 text-sm mb-5 leading-relaxed">{level.description}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {levelModules.map((mod) => (
                      <div key={mod.id} className="flex items-center gap-3 bg-white/[0.02] rounded-xl p-3">
                        <span className="text-lg">{mod.icon}</span>
                        <div>
                          <div className="text-sm font-medium text-white">{mod.title}</div>
                          <div className="text-xs text-dark-500">{mod.weekRange}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Gamification */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Sistema de Niveles</h2>
            <p className="text-dark-400 max-w-lg mx-auto">Gana puntos completando lecciones y quizzes.</p>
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
          <p className="text-dark-400 mb-8">Unete y transforma tu carrera con habilidades de IA.</p>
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
