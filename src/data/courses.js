import { modules as aiModules, levels as aiLevels, getModule as getAiModule, getLesson as getAiLesson, getNextLesson as getAiNextLesson, getPreviousLesson as getAiPreviousLesson } from './modules'
import { modules as csModules, levels as csLevels, getModule as getCsModule, getLesson as getCsLesson, getNextLesson as getCsNextLesson, getPreviousLesson as getCsPreviousLesson } from './cybersecurityModules'
import { cybersecurityQuizzes } from './cybersecurityQuestions'

export const courses = [
  {
    id: 'ai',
    title: 'IA No-code',
    subtitle: 'Especialista en Vibe Coding',
    description: 'Domina la Inteligencia Artificial sin escribir codigo. 3 niveles de aprendizaje progresivo.',
    icon: '🤖',
    color: '#48c9b0',
    levels: aiLevels,
    modules: aiModules
  },
  {
    id: 'cybersecurity',
    title: 'Ciberseguridad con IA',
    subtitle: 'Especialista en Seguridad IA',
    description: 'Protege sistemas y datos con Inteligencia Artificial. 4 niveles de ciberseguridad avanzada.',
    icon: '🛡️',
    color: '#10b981',
    levels: csLevels,
    modules: csModules
  }
]

export function getCourseByModuleId(moduleId) {
  if (moduleId >= 101) return courses[1]
  return courses[0]
}

export function getModule(courseId, moduleId) {
  if (courseId === 'cybersecurity') return getCsModule(moduleId)
  return getAiModule(moduleId)
}

export function getLesson(courseId, moduleId, lessonId) {
  if (courseId === 'cybersecurity') return getCsLesson(moduleId, lessonId)
  return getAiLesson(moduleId, lessonId)
}

export function getNextLesson(courseId, moduleId, lessonId) {
  if (courseId === 'cybersecurity') return getCsNextLesson(moduleId, lessonId)
  return getAiNextLesson(moduleId, lessonId)
}

export function getPreviousLesson(courseId, moduleId, lessonId) {
  if (courseId === 'cybersecurity') return getCsPreviousLesson(moduleId, lessonId)
  return getAiPreviousLesson(moduleId, lessonId)
}

export function getQuiz(courseId, moduleId) {
  if (courseId === 'cybersecurity') {
    return cybersecurityQuizzes.find(q => q.moduleId === parseInt(moduleId))
  }
  return null
}
