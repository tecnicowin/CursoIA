import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../App'
import { supabase } from '../lib/supabase'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { user } = useAuth()

  if (user) return <Navigate to="/dashboard" replace />

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setError(error.message)
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-sm animate-fadeIn">
        <div className="text-center mb-10">
          <div className="w-14 h-14 rounded-2xl bg-sky-500/15 border border-sky-500/20 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-sky-500/10">
            <img src="/logo-icon.svg" alt="IA" className="h-8 w-8" />
          </div>
          <h1 className="text-xl font-bold text-white mb-1.5">Iniciar Sesion</h1>
          <p className="text-dark-400 text-sm">Accede a tu plan de estudio</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl text-sm animate-slideUp">{error}</div>
          )}

          <div>
            <label className="block text-xs font-medium text-dark-400 mb-2 uppercase tracking-wider">Correo electronico</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-500" />
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                className="input-professional w-full pl-10"
                placeholder="tu@email.com" required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-dark-400 mb-2 uppercase tracking-wider">Contrasena</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-500" />
              <input
                type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                className="input-professional w-full pl-10 pr-11"
                placeholder="Tu contrasena" required
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-500 hover:text-dark-300 transition-colors">
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Entrando...' : 'Iniciar Sesion'}
          </button>
        </form>

        <p className="text-center text-dark-500 text-sm mt-8">
          No tienes cuenta? <Link to="/register" className="text-sky-400 hover:text-sky-300 font-medium transition-colors">Registrate</Link>
        </p>
      </div>
    </div>
  )
}
