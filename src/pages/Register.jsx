import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../App'
import { supabase } from '../lib/supabase'
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react'

export default function Register() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const { user } = useAuth()

  if (user) return <Navigate to="/dashboard" replace />

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { data, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } }
    })
    if (authError) { setError(authError.message); setLoading(false); return }

    if (data.user) {
      await supabase.from('profiles').insert({ id: data.user.id, full_name: fullName, total_points: 0, tier: 'bronce' })
    }
    setSuccess(true)
    setLoading(false)
  }

  if (success) return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8 text-center max-w-sm">
        <div className="text-4xl mb-4">✅</div>
        <h2 className="text-lg font-bold text-white mb-2">Cuenta Creada</h2>
        <p className="text-dark-400 text-sm mb-6 leading-relaxed">Revisa tu correo para confirmar tu cuenta y luego inicia sesion.</p>
        <Link to="/login" className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors inline-block">
          Ir a Iniciar Sesion
        </Link>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <img src="/logo-icon.svg" alt="IA" className="h-12 w-12 mx-auto mb-5" />
          <h1 className="text-xl font-bold text-white mb-1.5">Crear Cuenta</h1>
          <p className="text-dark-400 text-sm">Empieza a aprender IA gratis</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl text-sm">{error}</div>
          )}

          <div>
            <label className="block text-xs font-medium text-dark-400 mb-2 uppercase tracking-wide">Nombre completo</label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-500" />
              <input type="text" value={fullName} onChange={e => setFullName(e.target.value)}
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-dark-500 focus:border-primary-500/50 focus:outline-none transition-colors"
                placeholder="Tu nombre" required />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-dark-400 mb-2 uppercase tracking-wide">Correo electronico</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-500" />
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-dark-500 focus:border-primary-500/50 focus:outline-none transition-colors"
                placeholder="tu@email.com" required />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-dark-400 mb-2 uppercase tracking-wide">Contrasena</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-500" />
              <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl pl-10 pr-11 py-2.5 text-sm text-white placeholder-dark-500 focus:border-primary-500/50 focus:outline-none transition-colors"
                placeholder="Minimo 6 caracteres" required minLength={6} />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-500 hover:text-dark-300">
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-primary-600 hover:bg-primary-500 disabled:opacity-50 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors">
            {loading ? 'Creando...' : 'Crear Cuenta'}
          </button>
        </form>

        <p className="text-center text-dark-500 text-sm mt-8">
          Ya tienes cuenta? <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium">Inicia sesion</Link>
        </p>
      </div>
    </div>
  )
}
