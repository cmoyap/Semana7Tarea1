import jsPDF from 'jspdf';
import { GRIS } from '../constantes';

/**
 * Dibuja una celda de etiqueta y valor, usada en los datos del cliente.
 */
export function dibujarCelda(
  documento: jsPDF,
  posicionY: number,
  etiqueta: string,
  valor: string,
  posicionX: number,
  ancho: number
): void {
  documento.setFillColor(...GRIS);
  documento.rect(posicionX, posicionY, 28, 8, 'FD');
  documento.rect(posicionX + 28, posicionY, ancho - 28, 8);
  documento.setFont('helvetica', 'bold');
  documento.setFontSize(9);
  documento.setTextColor(34, 34, 34);
  documento.text(etiqueta, posicionX + 2, posicionY + 5.3);
  documento.setFont('helvetica', 'normal');
  documento.text(valor ?? '', posicionX + 30, posicionY + 5.3);
}
