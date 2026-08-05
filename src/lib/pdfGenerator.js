import { jsPDF } from 'jspdf'

const LEVEL_LABELS_AI = {
  1: 'Basico',
  2: 'Pro',
  3: 'Senior'
}

const LEVEL_LABELS_CS = {
  1: 'Principiante',
  2: 'Pro',
  3: 'Senior',
  4: 'Master'
}

const COURSE_TITLES = {
  ai: 'ESPECIALISTA EN VIBE CODING',
  cybersecurity: 'CIBERSEGURIDAD CON INTELIGENCIA ARTIFICIAL'
}

const TIER_COLORS = {
  bronce: [205, 127, 50],
  plata: [192, 192, 192],
  oro: [255, 215, 0],
  diamante: [185, 242, 255]
}

export function generateCertificate(userName, moduleName, tier, points, date, levelId, courseId = 'ai') {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })
  const w = doc.internal.pageSize.getWidth()
  const h = doc.internal.pageSize.getHeight()
  const cx = w / 2
  const labels = courseId === 'cybersecurity' ? LEVEL_LABELS_CS : LEVEL_LABELS_AI
  const levelLabel = labels[levelId] || 'Basico'
  const courseTitle = COURSE_TITLES[courseId] || COURSE_TITLES.ai
  const tierColor = TIER_COLORS[tier] || TIER_COLORS.bronce
  const accentColor = courseId === 'cybersecurity' ? [16, 185, 129] : [72, 201, 176]
  const secondaryColor = courseId === 'cybersecurity' ? [6, 95, 70] : [26, 82, 118]

  // Fondo oscuro
  doc.setFillColor(8, 12, 24)
  doc.rect(0, 0, w, h, 'F')

  // Borde externo
  doc.setDrawColor(...accentColor)
  doc.setLineWidth(2.5)
  doc.rect(8, 8, w - 16, h - 16)

  // Borde interno
  doc.setDrawColor(...accentColor)
  doc.setLineWidth(0.4)
  doc.rect(13, 13, w - 26, h - 26)

  // Linea decorativa superior
  doc.setDrawColor(...secondaryColor)
  doc.setLineWidth(0.8)
  doc.line(40, 22, w - 40, 22)

  // Encabezado empresa
  doc.setTextColor(...accentColor)
  doc.setFontSize(11)
  doc.setFont('helvetica', 'bold')
  doc.text('ELECTRONICA TECNICOWIN 2018 C.A.', cx, 30, { align: 'center' })

  doc.setTextColor(150, 160, 175)
  doc.setFontSize(8)
  doc.setFont('helvetica', 'normal')
  doc.text('J-411824518', cx, 36, { align: 'center' })

  // Linea separadora
  doc.setDrawColor(...accentColor)
  doc.setLineWidth(0.3)
  doc.line(70, 41, w - 70, 41)

  // Titulo CERTIFICADO
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(38)
  doc.setFont('helvetica', 'bold')
  doc.text('CERTIFICADO', cx, 56, { align: 'center' })

  // Subtitulo
  doc.setTextColor(150, 160, 175)
  doc.setFontSize(12)
  doc.setFont('helvetica', 'normal')
  doc.text('de Aprobacion y Reconocimiento', cx, 66, { align: 'center' })

  // Linea divisora
  doc.setDrawColor(...secondaryColor)
  doc.setLineWidth(0.6)
  doc.line(80, 73, w - 80, 73)

  // Otorgado a
  doc.setTextColor(150, 160, 175)
  doc.setFontSize(11)
  doc.text('Otorgado a:', cx, 84, { align: 'center' })

  // Nombre del estudiante
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(26)
  doc.setFont('helvetica', 'bold')
  doc.text(userName, cx, 97, { align: 'center' })

  // Linea bajo nombre
  const nameWidth = doc.getTextWidth(userName)
  doc.setDrawColor(...accentColor)
  doc.setLineWidth(0.4)
  doc.line(cx - nameWidth / 2 - 10, 101, cx + nameWidth / 2 + 10, 101)

  // Por completar
  doc.setTextColor(150, 160, 175)
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.text('Por completar satisfactoriamente el curso de:', cx, 110, { align: 'center' })

  // Titulo del curso
  doc.setTextColor(...accentColor)
  doc.setFontSize(18)
  doc.setFont('helvetica', 'bold')
  doc.text(courseTitle, cx, 121, { align: 'center' })

  // Nivel
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(13)
  doc.setFont('helvetica', 'bold')
  doc.text(`Nivel: ${levelLabel}`, cx, 131, { align: 'center' })

  // Puntos y tier
  const tierName = tier.charAt(0).toUpperCase() + tier.slice(1)
  doc.setTextColor(...tierColor)
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.text(`Puntos acumulados: ${points} pts  |  Rango: ${tierName}`, cx, 140, { align: 'center' })

  // Fecha
  doc.setTextColor(130, 140, 155)
  doc.setFontSize(9)
  doc.text(`Fecha de emision: ${date}`, cx, 152, { align: 'center' })

  // ID del certificado
  const prefix = courseId === 'cybersecurity' ? 'CS' : 'TCW'
  const certId = `${prefix}-${Date.now().toString(36).toUpperCase()}`
  doc.setFontSize(7)
  doc.text(`ID: ${certId}`, cx, 158, { align: 'center' })

  // Linea inferior
  doc.setDrawColor(...secondaryColor)
  doc.setLineWidth(0.6)
  doc.line(70, 164, w - 70, 164)

  // Footer
  doc.setTextColor(100, 110, 125)
  doc.setFontSize(7)
  doc.text('Electronica Tecnicowin 2018 C.A.  |  Plataforma de IA No-code', cx, 170, { align: 'center' })
  doc.text('Desarrollado por Tecnicowin 2018 C.A.  |  J-411824518', cx, 175, { align: 'center' })

  return doc
}

export function downloadCertificate(userName, moduleName, tier, points, levelId, courseId = 'ai') {
  const date = new Date().toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
  const doc = generateCertificate(userName, moduleName, tier, points, date, levelId, courseId)
  const labels = courseId === 'cybersecurity' ? LEVEL_LABELS_CS : LEVEL_LABELS_AI
  const suffix = courseId === 'cybersecurity' ? 'ciberseguridad' : 'vibe-coding'
  doc.save(`certificado-${suffix}-${labels[levelId] || 'basico'}.pdf`)
}
