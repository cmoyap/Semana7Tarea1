import jsPDF from 'jspdf';
import { ANCHO, AZUL, MARGEN } from '../constantes';
import { Columna } from '../tipos';

/**
 * Dibuja una tabla con encabezado y filas.
 * Devuelve la nueva posición vertical después de dibujarla.
 */
export function dibujarTabla(
  documento: jsPDF,
  posicionY: number,
  columnas: Columna[],
  filas: string[][]
): number {
  documento.setFillColor(...AZUL);
  documento.rect(MARGEN, posicionY, ANCHO, 8, 'F');
  documento.setFont('helvetica', 'bold');
  documento.setFontSize(9);
  documento.setTextColor(255, 255, 255);

  let posicionX = MARGEN;
  for (const columna of columnas) {
    documento.text(columna.titulo, posicionX + columna.ancho / 2, posicionY + 5.3, {
      align: 'center'
    });
    posicionX += columna.ancho;
  }
  posicionY += 8;

  documento.setFont('helvetica', 'normal');
  documento.setTextColor(34, 34, 34);

  for (const fila of filas) {
    posicionX = MARGEN;
    fila.forEach((celda, indice) => {
      const columna = columnas[indice];
      const alinear = columna.alinear ?? 'center';
      const textoX =
        alinear === 'left'
          ? posicionX + 2
          : alinear === 'right'
            ? posicionX + columna.ancho - 2
            : posicionX + columna.ancho / 2;

      documento.text(celda, textoX, posicionY + 5, { align: alinear });
      documento.rect(posicionX, posicionY, columna.ancho, 7.5);
      posicionX += columna.ancho;
    });
    posicionY += 7.5;
  }

  return posicionY + 6;
}
