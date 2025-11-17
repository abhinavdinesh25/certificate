import React, { useRef } from 'react'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export default function CertificateEditor({ template, fields, setFields }) {
  const CertComponent = template.component
  const certRef = useRef(null)

  // DOWNLOAD PDF
  async function downloadPdf() {
    const el = certRef.current
    if (!el) return

    try {
      const canvas = await html2canvas(el, { scale: 2, useCORS: true })
      const imgData = canvas.toDataURL('image/png')

      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
      })

      // A4 dimensions in mm
      const pageWidth = pdf.internal.pageSize.getWidth()
      const pageHeight = pdf.internal.pageSize.getHeight()

      const imgWidthPx = canvas.width
      const imgHeightPx = canvas.height

      const ratio = Math.min(pageWidth / imgWidthPx, pageHeight / imgHeightPx)

      const imgWidth = imgWidthPx * ratio
      const imgHeight = imgHeightPx * ratio

      const x = (pageWidth - imgWidth) / 2
      const y = (pageHeight - imgHeight) / 2

      pdf.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight)
      pdf.save(`${fields.recipient || 'certificate'}.pdf`)
    } catch (err) {
      console.error('PDF ERROR:', err)
      alert('Could not generate PDF. See console for error.')
    }
  }

  // RESET FIELDS
  function handleReset() {
    setFields({
      recipient: 'Student Name',
      award: 'Excellence Award',
      details: 'For outstanding performance',
      date: new Date().toLocaleDateString()
    })
  }

  return (
    <div className="editor">
      <div className="controls">
        <button onClick={downloadPdf} className="btn primary">Download PDF</button>
        <button onClick={handleReset} className="btn">Reset</button>
      </div>

      <div className="preview">
        <h3>Preview</h3>
        <div className="preview-area">
          <CertComponent fields={fields} innerRef={certRef} />
        </div>
      </div>
    </div>
  )
}
