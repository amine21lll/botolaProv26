import { jsPDF } from 'jspdf'
import QRCode from 'qrcode'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

export async function generateTicketPDF(ticketData: {
    id: string,
    matchTitle: string,
    date: string,
    time: string,
    stadium: string,
    section: string,
    customerName: string,
    price: number
}) {
    // Create a new PDF document (A4 size, portrait)
    const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
    })

    // Colors
    const primaryColor = '#00A651'
    const secondaryColor = '#E30613'
    const textColor = '#333333'

    // Dimensions
    const ticketWidth = 190
    const ticketHeight = 90
    const startX = 10
    const startY = 20

    // 1. Draw Ticket Background (Rect)
    doc.setDrawColor(200, 200, 200)
    doc.setFillColor(255, 255, 255)
    doc.roundedRect(startX, startY, ticketWidth, ticketHeight, 5, 5, 'FD')

    // 2. Add Left Banner (Primary Color)
    doc.setFillColor(primaryColor)
    doc.roundedRect(startX, startY, 40, ticketHeight, 5, 5, 'F')
    // Fix right side of the banner to make it flat, not rounded
    doc.rect(startX + 20, startY, 20, ticketHeight, 'F')

    // Banner Text (Rotated 90 degrees)
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(24)
    doc.setFont('helvetica', 'bold')
    // Botola Pro text rotated
    doc.text('BOTOLA TICKET', startX + 25, startY + ticketHeight - 15, { angle: 90 })

    // 3. Header Information
    doc.setTextColor(textColor)
    doc.setFontSize(16)
    doc.text(ticketData.matchTitle, startX + 45, startY + 15)

    // Sub-header (Date & Stadium)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    const formattedDate = format(new Date(ticketData.date), 'EEEE d MMMM yyyy', { locale: fr })
    doc.text(`${formattedDate} à ${ticketData.time}`, startX + 45, startY + 23)
    doc.text(ticketData.stadium, startX + 45, startY + 29)

    // 4. Ticket Details Box
    doc.setDrawColor(220, 220, 220)
    doc.setFillColor(249, 250, 251)
    doc.roundedRect(startX + 45, startY + 35, 95, 45, 3, 3, 'FD')

    // Detail fields
    const addDetail = (label: string, value: string, x: number, y: number) => {
        doc.setFontSize(8)
        doc.setTextColor(150, 150, 150)
        doc.text(label, x, y)

        doc.setFontSize(11)
        doc.setTextColor(textColor)
        doc.setFont('helvetica', 'bold')
        doc.text(value, x, y + 5)
        doc.setFont('helvetica', 'normal')
    }

    addDetail('CLIENT', ticketData.customerName, startX + 50, startY + 45)
    addDetail('TRIBUNE / SECTION', ticketData.section, startX + 50, startY + 65)
    addDetail('PRIX', `${ticketData.price} MAD`, startX + 110, startY + 65)

    // 5. QR Code Section (Right side)
    // Draw separation line (dashed)
    doc.setDrawColor(200, 200, 200)
    doc.setLineWidth(0.5)
    // Simulated dashed line for folding
    for (let i = startY + 5; i < startY + ticketHeight - 5; i += 4) {
        doc.line(startX + 145, i, startX + 145, i + 2)
    }

    // Generate QR Code as base64 image
    try {
        const qrDataUrl = await QRCode.toDataURL(ticketData.id, {
            width: 400,
            margin: 1,
            color: { dark: '#000000', light: '#ffffff' }
        })

        // Add QR Code
        doc.addImage(qrDataUrl, 'PNG', startX + 150, startY + 15, 35, 35)

        // Add Ticket ID below QR code
        doc.setFontSize(9)
        doc.setTextColor(textColor)
        doc.setFont('helvetica', 'bold')
        doc.text(ticketData.id, startX + 167.5, startY + 55, { align: 'center' })

        doc.setFontSize(7)
        doc.setFont('helvetica', 'normal')
        doc.setTextColor(150, 150, 150)
        doc.text('Scannez ce code a l\'entree', startX + 167.5, startY + 61, { align: 'center' })
        doc.text('Billet non remboursable', startX + 167.5, startY + 70, { align: 'center' })

    } catch (error) {
        console.error('Failed to generate QR code', error)
    }

    // Draw circle cutouts on the separation line
    doc.setFillColor(255, 255, 255)
    doc.setDrawColor(200, 200, 200)
    // Top semi-circle
    doc.circle(startX + 145, startY, 4, 'FD')
    // Bottom semi-circle
    doc.circle(startX + 145, startY + ticketHeight, 4, 'FD')

    // Instructions
    doc.setFontSize(9)
    doc.setTextColor(100, 100, 100)
    doc.text('Imprimez ce billet ou presentez-le sur votre smartphone.', startX, startY + ticketHeight + 10)
    doc.text('Veuillez vous presenter au stade au moins 2 heures avant le debut du match.', startX, startY + ticketHeight + 15)

    // Download PDF
    doc.save(`billet-${ticketData.id}.pdf`)
}
