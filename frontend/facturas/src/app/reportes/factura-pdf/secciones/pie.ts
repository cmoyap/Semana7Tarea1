import jsPDF from 'jspdf';

/**
 * Dibuja el pie de página del reporte.
 */
export function dibujarPie(documento: jsPDF): void {
  documento.setFont('helvetica', 'normal');
  documento.setFontSize(8);
  documento.setTextColor(100, 116, 139);
  documento.text(
    'Gracias por su compra. Documento de prueba sin validez tributaria.',
    105,
    285,
    { align: 'center' }
  );
}
