import jsPDF from 'jspdf';
import { AZUL, MARGEN } from '../constantes';

/**
 * Dibuja un subtítulo de sección.
 * Devuelve la nueva posición vertical.
 */
export function dibujarSubtitulo(documento: jsPDF, posicionY: number, texto: string): number {
  documento.setFont('helvetica', 'bold');
  documento.setFontSize(12);
  documento.setTextColor(...AZUL);
  documento.text(texto, MARGEN, posicionY);

  return posicionY + 4;
}
