import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect, createContext, useContext } from 'react'
import { supabase } from './lib/supabase'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import ModuleDetail from './pages/ModuleDetail'
import Lesson from './pages/Lesson'
import Quiz from './pages/Quiz'
import Certificates from './pages/Certificates'
import Navbar from './components/layout/Navbar'

export const AuthContext = createContext(null)

export function useAuth() {
  return useContext(AuthContext)
}

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-dark-950">
      <div className="text-primary-400 text-xl">Cargando...</div>
    </div>
  )
  if (!user) return <Navigate to="/login" />
  return children
}

export default function App() {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      if (session?.user) fetchProfile(session.user.id)
      else setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) fetchProfile(session.user.id)
      else { setProfile(null); setLoading(false) }
    })

    return () => subscription.unsubscribe()
  }, [])

  async function fetchProfile(userId) {
    try {
      let { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single()

      if (error || !data) {
        const { data: authUser } = await supabase.auth.getUser()
        const nombre = authUser?.user?.user_metadata?.full_name || 'Estudiante'
        const { data: newProfile } = await supabase.from('profiles').insert({
          id: userId,
          full_name: nombre,
          total_points: 0,
          tier: 'bronce'
        }).select().single()
        data = newProfile
      }

      setProfile(data)
    } catch (err) {
      console.error('Profile fetch failed:', err)
    } finally {
      setLoading(false)
    }
  }

  async function refreshProfile() {
    if (user) {
      const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      setProfile(data)
    }
  }

  const value = { user, profile, loading, refreshProfile }

  return (
    <AuthContext.Provider value={value}>
      <Router>
        <div className="min-h-screen bg-dark-950 text-dark-100 font-[Verdana]">
          <Navbar />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/dashboard/:courseId" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/course/:courseId/module/:moduleId" element={<ProtectedRoute><ModuleDetail /></ProtectedRoute>} />
            <Route path="/course/:courseId/module/:moduleId/lesson/:lessonId" element={<ProtectedRoute><Lesson /></ProtectedRoute>} />
            <Route path="/course/:courseId/module/:moduleId/quiz" element={<ProtectedRoute><Quiz /></ProtectedRoute>} />
            <Route path="/module/:moduleId" element={<ProtectedRoute><ModuleDetail /></ProtectedRoute>} />
            <Route path="/module/:moduleId/lesson/:lessonId" element={<ProtectedRoute><Lesson /></ProtectedRoute>} />
            <Route path="/module/:moduleId/quiz" element={<ProtectedRoute><Quiz /></ProtectedRoute>} />
            <Route path="/certificates" element={<ProtectedRoute><Certificates /></ProtectedRoute>} />
          </Routes>
        </div>
      </Router>
    </AuthContext.Provider>
  )
}
