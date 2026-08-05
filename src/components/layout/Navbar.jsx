import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../App'
import { supabase } from '../../lib/supabase'
import { getTierInfo } from '../../lib/points'
import { LogOut, User, Award, Home } from 'lucide-react'

export default function Navbar() {
  const { user, profile } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/')
  }

  return (
    <nav className="glass sticky top-0 z-50 border-b-0" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#0ea5e9] to-[#0369a1] flex items-center justify-center shadow-lg shadow-sky-500/20 group-hover:shadow-sky-500/40 transition-shadow">
            <img src="/logo-icon.svg" alt="IA" className="h-5 w-5" />
          </div>
          <span className="font-semibold text-sm text-white hidden sm:block tracking-tight">IA No-code</span>
        </Link>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Link to="/dashboard" className="w-9 h-9 rounded-xl flex items-center justify-center text-dark-400 hover:text-white hover:bg-white/[0.06] transition-all">
                <Home size={17} />
              </Link>
              <Link to="/certificates" className="w-9 h-9 rounded-xl flex items-center justify-center text-dark-400 hover:text-white hover:bg-white/[0.06] transition-all">
                <Award size={17} />
              </Link>
              {profile && (
                <div className="flex items-center gap-3 pl-3 ml-1 border-l border-white/[0.08]">
                  <div className="text-right hidden sm:block">
                    <div className="text-xs font-medium text-dark-200">{profile.full_name}</div>
                    <div className="text-[11px] font-medium" style={{ color: getTierInfo(profile.tier).color }}>
                      {getTierInfo(profile.tier).icon} {getTierInfo(profile.tier).name} · {profile.total_points} pts
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#0ea5e9] to-[#0369a1] flex items-center justify-center shadow-lg shadow-sky-500/20">
                    <User size={14} className="text-white" />
                  </div>
                </div>
              )}
              <button onClick={handleLogout} className="w-9 h-9 rounded-xl flex items-center justify-center text-dark-500 hover:text-red-400 hover:bg-red-500/10 transition-all ml-1">
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary text-xs px-4 py-2">
                Iniciar Sesion
              </Link>
              <Link to="/register" className="btn-primary text-xs px-4 py-2">
                Registrarse
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
