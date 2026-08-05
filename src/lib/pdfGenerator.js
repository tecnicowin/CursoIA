import { jsPDF } from 'jspdf'

export function generateCertificate(userName, moduleName, tier, points, date) {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })

  const width = doc.internal.pageSize.getWidth()
  const height = doc.internal.pageSize.getHeight()

  // Background
  doc.setFillColor(15, 23, 42)
  doc.rect(0, 0, width, height, 'F')

  // Border
  doc.setDrawColor(99, 102, 241)
  doc.setLineWidth(2)
  doc.rect(10, 10, width - 20, height - 20)

  // Inner border
  doc.setDrawColor(99, 102, 241)
  doc.setLineWidth(0.5)
  doc.rect(15, 15, width - 30, height - 30)

  // Title
  doc.setTextColor(99, 102, 241)
  doc.setFontSize(36)
  doc.text('CERTIFICADO', width / 2, 50, { align: 'center' })

  // Subtitle
  doc.setTextColor(203, 213, 225)
  doc.setFontSize(14)
  doc.text('de Aprobacion - AI Learning Platform', width / 2, 62, { align: 'center' })

  // Divider
  doc.setDrawColor(99, 102, 241)
  doc.setLineWidth(1)
  doc.line(60, 70, width - 60, 70)

  // Recipient text
  doc.setTextColor(148, 163, 184)
  doc.setFontSize(12)
  doc.text('Otorgado a:', width / 2, 85, { align: 'center' })

  // Name
  doc.setTextColor(241, 245, 249)
  doc.setFontSize(28)
  doc.text(userName, width / 2, 100, { align: 'center' })

  // Module text
  doc.setTextColor(148, 163, 184)
  doc.setFontSize(12)
  doc.text('Por completar satisfactoriamente:', width / 2, 115, { align: 'center' })

  // Module name
  doc.setTextColor(129, 140, 248)
  doc.setFontSize(18)
  doc.text(moduleName, width / 2, 128, { align: 'center' })

  // Tier and points
  const tierEmoji = tier === 'diamante' ? 'DIAMANTE' : tier === 'oro' ? 'ORO' : tier === 'plata' ? 'PLATA' : 'BRONCE'
  doc.setTextColor(203, 213, 225)
  doc.setFontSize(11)
  doc.text(`Nivel alcanzado: ${tierEmoji} | Puntos: ${points}`, width / 2, 142, { align: 'center' })

  // Date
  doc.setTextColor(100, 116, 139)
  doc.setFontSize(10)
  doc.text(`Fecha: ${date}`, width / 2, 155, { align: 'center' })

  // ID
  const certId = `AI-${Date.now().toString(36).toUpperCase()}`
  doc.setFontSize(8)
  doc.text(`ID: ${certId}`, width / 2, 165, { align: 'center' })

  // Footer line
  doc.setDrawColor(99, 102, 241)
  doc.setLineWidth(0.5)
  doc.line(60, 172, width - 60, 172)

  doc.setTextColor(100, 116, 139)
  doc.setFontSize(8)
  doc.text('AI Learning Platform - Certificado de Aprobacion', width / 2, 180, { align: 'center' })

  return doc
}

export function downloadCertificate(userName, moduleName, tier, points) {
  const date = new Date().toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
  const doc = generateCertificate(userName, moduleName, tier, points, date)
  doc.save(`certificado-${moduleName.replace(/\s+/g, '-').toLowerCase()}.pdf`)
}
