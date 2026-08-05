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
    <nav className="bg-[#080c18]/80 backdrop-blur-xl border-b border-white/[0.05] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <img src="/logo-icon.svg" alt="IA" className="h-7 w-7" />
          <span className="font-semibold text-sm text-dark-100 hidden sm:block">IA No-code</span>
        </Link>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              <Link to="/dashboard" className="text-dark-400 hover:text-white transition-colors text-sm">
                <Home size={18} />
              </Link>
              <Link to="/certificates" className="text-dark-400 hover:text-white transition-colors text-sm">
                <Award size={18} />
              </Link>
              {profile && (
                <div className="flex items-center gap-2.5 pl-3 border-l border-white/[0.08]">
                  <div className="text-right hidden sm:block">
                    <div className="text-xs font-medium text-dark-200">{profile.full_name}</div>
                    <div className="text-[11px]" style={{ color: getTierInfo(profile.tier).color }}>
                      {getTierInfo(profile.tier).icon} {getTierInfo(profile.tier).name} · {profile.total_points} pts
                    </div>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#1a5276] to-[#48c9b0] flex items-center justify-center">
                    <User size={14} className="text-white" />
                  </div>
                </div>
              )}
              <button onClick={handleLogout} className="text-dark-500 hover:text-red-400 transition-colors p-1">
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-dark-400 hover:text-white transition-colors text-sm">
                Iniciar Sesion
              </Link>
              <Link to="/register" className="bg-gradient-to-r from-[#1a5276] to-[#48c9b0] hover:opacity-90 text-white px-4 py-1.5 rounded-lg text-sm font-medium transition-all">
                Registrarse
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
