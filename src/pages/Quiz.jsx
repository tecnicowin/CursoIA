import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { getCourseByModuleId } from '../data/courses'
import { getModule as getAiModule } from '../data/modules'
import { getModule as getCsModule } from '../data/cybersecurityModules'
import { getQuiz as getAiQuiz, calculateScore as calcAiScore } from '../data/questions'
import { cybersecurityQuizzes } from '../data/cybersecurityQuestions'
import { useAuth } from '../App'
import { supabase } from '../lib/supabase'
import { POINTS, calculateTier } from '../lib/points'
import { ArrowLeft, RotateCcw, Award } from 'lucide-react'

function resolveModule(moduleId) {
  const id = parseInt(moduleId)
  if (id >= 101) return getCsModule(id)
  return getAiModule(id)
}

function resolveQuiz(moduleId) {
  const id = parseInt(moduleId)
  if (id >= 101) return cybersecurityQuizzes.find(q => q.moduleId === id)
  return getAiQuiz(moduleId)
}

function calculateScore(quiz, answers) {
  let correct = 0
  quiz.questions.forEach((q, idx) => {
    if (answers[idx] === q.correct) correct++
  })
  const score = Math.round((correct / quiz.questions.length) * 100)
  return { score, correct, total: quiz.questions.length, passed: score >= 70 }
}

export default function Quiz() {
  const { courseId, moduleId } = useParams()
  const { profile, refreshProfile } = useAuth()
  const mod = resolveModule(moduleId)
  const quiz = resolveQuiz(moduleId)
  const course = getCourseByModuleId(parseInt(moduleId))

  const coursePrefix = courseId ? `/course/${courseId}` : ''

  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [result, setResult] = useState(null)
  const [saving, setSaving] = useState(false)

  if (!quiz || !mod) return (
    <div className="max-w-2xl mx-auto px-6 py-16 text-center">
      <div className="text-4xl mb-4">❌</div>
      <h1 className="text-xl font-bold text-white mb-3">Quiz no encontrado</h1>
      <Link to="/dashboard" className="text-primary-400 hover:text-primary-300 text-sm">Volver al Dashboard</Link>
    </div>
  )

  const question = quiz.questions[currentQ]
  const total = quiz.questions.length
  const progress = ((currentQ + 1) / total) * 100

  function selectAnswer(idx) { setAnswers({ ...answers, [currentQ]: idx }) }

  async function submitQuiz() {
    const res = calculateScore(quiz, answers)
    setResult(res)
    setSubmitted(true)
    if (res.passed && profile) {
      setSaving(true)
      const earned = res.score === 100 ? POINTS.QUIZ_PERFECT : POINTS.QUIZ_PASS
      const newPoints = (profile.total_points || 0) + earned
      const passedModules = [...(profile.modules_passed || [])]
      if (!passedModules.includes(parseInt(moduleId))) passedModules.push(parseInt(moduleId))
      await supabase.from('quiz_attempts').insert({ user_id: profile.id, module_id: parseInt(moduleId), score: res.score, passed: res.passed, answers })
      await supabase.from('profiles').update({ total_points: newPoints, tier: calculateTier(newPoints), modules_passed: passedModules }).eq('id', profile.id)
      await refreshProfile()
      setSaving(false)
    }
  }

  function retryQuiz() { setCurrentQ(0); setAnswers({}); setSubmitted(false); setResult(null) }

  if (submitted && result) return (
    <div className="max-w-lg mx-auto px-6 py-12">
      <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8 text-center">
        <div className="text-5xl mb-5">{result.passed ? '🎉' : '😔'}</div>
        <h1 className="text-xl font-bold text-white mb-2">
          {result.passed ? 'Excelente trabajo!' : 'Sigue intentando'}
        </h1>
        <p className="text-dark-400 text-sm mb-8 leading-relaxed">
          {result.passed ? 'Has aprobado el quiz.' : 'Necesitas 70% para aprobar. Revisa el material y vuelve a intentarlo.'}
        </p>

        <div className="inline-block bg-white/[0.04] rounded-xl px-8 py-6 mb-6">
          <div className="text-4xl font-bold mb-1" style={{ color: result.passed ? '#10b981' : '#ef4444' }}>{result.score}%</div>
          <div className="text-dark-500 text-sm">{result.correct} de {result.total} correctas</div>
          {result.passed && <div className="text-primary-400 text-sm mt-1">+{result.score === 100 ? POINTS.QUIZ_PERFECT : POINTS.QUIZ_PASS} pts</div>}
        </div>

        {saving && <div className="text-primary-400 text-xs mb-4">Guardando...</div>}

        <div className="flex flex-col gap-3">
          {!result.passed && (
            <button onClick={retryQuiz} className="bg-primary-600 hover:bg-primary-500 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2">
              <RotateCcw size={15} /> Intentar de Nuevo
            </button>
          )}
          {result.passed && (
            <Link to="/certificates" className="bg-amber-500/90 hover:bg-amber-500 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2">
              <Award size={15} /> Ver Certificados
            </Link>
          )}
          <Link to={`${coursePrefix}/module/${mod.id}`} className="text-dark-400 hover:text-white text-sm text-center transition-colors">
            Volver al Modulo
          </Link>
        </div>
      </div>
    </div>
  )

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <Link to={`${coursePrefix}/module/${mod.id}`} className="inline-flex items-center gap-1.5 text-dark-500 hover:text-primary-400 transition-colors mb-8 text-sm">
        <ArrowLeft size={14} /> Volver a {mod.title}
      </Link>

      <div className="mb-8">
        <div className="flex justify-between text-xs text-dark-500 mb-2">
          <span>{course?.icon} {quiz.title}</span>
          <span>{currentQ + 1} / {total}</span>
        </div>
        <div className="h-1 bg-dark-700/50 rounded-full overflow-hidden">
          <div className="h-full bg-primary-500 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 sm:p-8 mb-6">
        <div className="text-xs text-primary-400 font-medium mb-3 tracking-wide">Pregunta {currentQ + 1}</div>
        <h2 className="text-base font-semibold text-white mb-6 leading-relaxed">{question.question}</h2>

        <div className="space-y-3">
          {question.options.map((opt, idx) => (
            <button key={idx} onClick={() => selectAnswer(idx)}
              className={`w-full text-left p-4 rounded-xl border text-sm transition-all ${
                answers[currentQ] === idx
                  ? 'border-primary-500/50 bg-primary-500/10 text-white'
                  : 'border-white/[0.06] bg-white/[0.02] text-dark-300 hover:border-white/[0.12] hover:bg-white/[0.04]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                  answers[currentQ] === idx ? 'border-primary-500 bg-primary-500' : 'border-dark-500'
                }`}>
                  {answers[currentQ] === idx && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                </div>
                <span className="leading-relaxed">{opt}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <button onClick={() => setCurrentQ(Math.max(0, currentQ - 1))} disabled={currentQ === 0}
          className="text-dark-500 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed text-sm transition-colors">
          Anterior
        </button>

        <div className="flex gap-1.5">
          {quiz.questions.map((_, idx) => (
            <button key={idx} onClick={() => setCurrentQ(idx)}
              className={`w-2 h-2 rounded-full transition-colors ${
                idx === currentQ ? 'bg-primary-500' : answers[idx] !== undefined ? 'bg-primary-800' : 'bg-dark-600'
              }`} />
          ))}
        </div>

        {currentQ === total - 1 ? (
          <button onClick={submitQuiz} disabled={Object.keys(answers).length < total}
            className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed text-white px-5 py-2 rounded-xl text-sm font-semibold transition-colors">
            Enviar
          </button>
        ) : (
          <button onClick={() => setCurrentQ(currentQ + 1)} className="text-primary-400 hover:text-primary-300 text-sm transition-colors">
            Siguiente
          </button>
        )}
      </div>
    </div>
  )
}
