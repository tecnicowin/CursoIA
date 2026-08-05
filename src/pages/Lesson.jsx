import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { getCourseByModuleId } from '../data/courses'
import { getModule as getAiModule, getLesson as getAiLesson, getNextLesson as getAiNext, getPreviousLesson as getAiPrev } from '../data/modules'
import { getModule as getCsModule, getLesson as getCsLesson, getNextLesson as getCsNext, getPreviousLesson as getCsPrev } from '../data/cybersecurityModules'
import { useAuth } from '../App'
import { supabase } from '../lib/supabase'
import { POINTS, calculateTier } from '../lib/points'
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react'

function resolveModule(moduleId) {
  const id = parseInt(moduleId)
  if (id >= 101) return getCsModule(id)
  return getAiModule(id)
}

function resolveLesson(moduleId, lessonId) {
  const id = parseInt(moduleId)
  if (id >= 101) return getCsLesson(id, lessonId)
  return getAiLesson(id, lessonId)
}

function resolveNext(moduleId, lessonId) {
  const id = parseInt(moduleId)
  if (id >= 101) return getCsNext(id, lessonId)
  return getAiNext(id, lessonId)
}

function resolvePrev(moduleId, lessonId) {
  const id = parseInt(moduleId)
  if (id >= 101) return getCsPrev(id, lessonId)
  return getAiPrev(id, lessonId)
}

export default function Lesson() {
  const { courseId, moduleId, lessonId } = useParams()
  const mod = resolveModule(moduleId)
  const lesson = resolveLesson(moduleId, lessonId)
  const next = resolveNext(moduleId, lessonId)
  const prev = resolvePrev(moduleId, lessonId)
  const course = getCourseByModuleId(parseInt(moduleId))
  const { profile, refreshProfile } = useAuth()
  const [completed, setCompleted] = useState(false)

  const coursePrefix = courseId ? `/course/${courseId}` : ''

  if (!lesson || !mod) return (
    <div className="max-w-4xl mx-auto px-6 lg:px-10 py-16 text-center">
      <div className="text-4xl mb-4">❌</div>
      <h1 className="text-xl font-bold text-white mb-3">Leccion no encontrada</h1>
      <Link to="/dashboard" className="text-primary-400 hover:text-primary-300 text-sm">Volver al Dashboard</Link>
    </div>
  )

  async function completeLesson() {
    if (!profile || completed) return
    const newPoints = (profile.total_points || 0) + POINTS.LESSON_COMPLETE
    const newTier = calculateTier(newPoints)
    await supabase.from('profiles').update({ total_points: newPoints, tier: newTier }).eq('id', profile.id)
    await refreshProfile()
    setCompleted(true)
  }

  function renderContent(content) {
    const lines = content.split('\n')
    const elements = []
    let tableRows = []
    let inTable = false

    function flushTable(key) {
      if (tableRows.length === 0) return
      elements.push(
        <div key={key} className="overflow-x-auto my-6">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                {tableRows[0]?.map((cell, ci) => (
                  <th key={ci} className="bg-white/[0.04] border border-white/[0.06] px-4 py-2.5 text-left font-medium text-dark-200">{cell}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableRows.slice(1).map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="border border-white/[0.06] px-4 py-2.5 text-dark-300">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
      tableRows = []
    }

    lines.forEach((line, idx) => {
      if (line.startsWith('|') && line.includes('|')) {
        if (!inTable) inTable = true
        if (line.match(/^\|[\s-|]+\|$/)) return
        tableRows.push(line.split('|').filter(c => c.trim()).map(c => c.trim()))
        return
      } else if (inTable) {
        flushTable(`table-${idx}`)
        inTable = false
      }

      if (line.startsWith('### ')) {
        elements.push(<h3 key={idx} className="text-lg font-semibold text-white mt-8 mb-3">{line.replace('### ', '')}</h3>)
      } else if (line.startsWith('## ')) {
        elements.push(<h2 key={idx} className="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/[0.06]">{line.replace('## ', '')}</h2>)
      } else if (line.startsWith('- **')) {
        const match = line.match(/^- \*\*(.+?)\*\*:?\s*(.*)$/)
        if (match) {
          elements.push(
            <div key={idx} className="flex gap-2.5 ml-1 mb-2">
              <span className="text-primary-400 mt-1.5 text-xs">●</span>
              <span className="text-dark-300 leading-relaxed"><strong className="text-dark-100">{match[1]}</strong>{match[2] ? ': ' + match[2] : ''}</span>
            </div>
          )
        }
      } else if (line.startsWith('- ')) {
        elements.push(
          <div key={idx} className="flex gap-2.5 ml-1 mb-2">
            <span className="text-primary-400 mt-1.5 text-xs">●</span>
            <span className="text-dark-300 leading-relaxed">{line.replace('- ', '')}</span>
          </div>
        )
      } else if (line.match(/^\d+\. /)) {
        elements.push(
          <div key={idx} className="flex gap-3 ml-1 mb-2">
            <span className="text-primary-400 font-semibold text-sm mt-0.5">{line.match(/^(\d+)/)[1]}.</span>
            <span className="text-dark-300 leading-relaxed">{line.replace(/^\d+\.\s*/, '')}</span>
          </div>
        )
      } else if (line.startsWith('> ')) {
        elements.push(
          <blockquote key={idx} className="border-l-2 border-primary-500/40 pl-4 my-5 text-dark-400 italic leading-relaxed">
            {line.replace('> ', '')}
          </blockquote>
        )
      } else if (line.trim()) {
        const processed = line
          .replace(/\*\*(.+?)\*\*/g, '<strong class="text-dark-100 font-semibold">$1</strong>')
          .replace(/`(.+?)`/g, '<code class="bg-white/[0.06] text-primary-300 px-1.5 py-0.5 rounded text-sm">$1</code>')
        elements.push(<p key={idx} className="text-dark-300 mb-3 leading-relaxed" dangerouslySetInnerHTML={{ __html: processed }} />)
      }
    })

    if (inTable) flushTable('last-table')
    return elements
  }

  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-10 py-10">
      <Link to={`${coursePrefix}/module/${mod.id}`} className="inline-flex items-center gap-1.5 text-dark-500 hover:text-primary-400 transition-colors mb-8 text-sm">
        <ArrowLeft size={14} /> Volver a {mod.title}
      </Link>

      <div className="mb-8">
        <div className="text-xs text-dark-500 mb-2 tracking-wide">{course?.icon} {mod.title} · Leccion {lessonId}</div>
        <h1 className="text-xl sm:text-2xl font-bold text-white">{lesson.title}</h1>
      </div>

      <article className="bg-white/[0.02] border border-white/[0.05] rounded-2xl p-6 sm:p-8 mb-10">
        {renderContent(lesson.content)}
      </article>

      <button
        onClick={completeLesson}
        disabled={completed}
        className={`w-full py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 mb-6 text-sm ${
          completed
            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 cursor-default'
            : 'bg-emerald-600 hover:bg-emerald-500 text-white'
        }`}
      >
        <CheckCircle size={16} /> {completed ? 'Completada!' : `Marcar como Completada (+${POINTS.LESSON_COMPLETE} pts)`}
      </button>

      <div className="flex items-center justify-between gap-4">
        {prev ? (
          <Link to={`${coursePrefix}/module/${mod.id}/lesson/${prev.id}`} className="text-dark-400 hover:text-white transition-colors text-sm flex items-center gap-1.5">
            <ArrowLeft size={14} /> Anterior
          </Link>
        ) : <div />}
        {next ? (
          <Link to={`${coursePrefix}/module/${mod.id}/lesson/${next.id}`} className="bg-primary-600 hover:bg-primary-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2">
            Siguiente <ArrowRight size={14} />
          </Link>
        ) : (
          <Link to={`${coursePrefix}/module/${mod.id}/quiz`} className="bg-amber-500 hover:bg-amber-400 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2">
            Tomar Quiz <ArrowRight size={14} />
          </Link>
        )}
      </div>
    </div>
  )
}
