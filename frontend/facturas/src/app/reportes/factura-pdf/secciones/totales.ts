import jsPDF from 'jspdf';
import { FacturaCompleta } from '../../../interfaces/factura-completa';
import { ANCHO, AZUL, MARGEN } from '../constantes';
import { formatearDinero } from '../formato';

/**
 * Dibuja el bloque de subtotales, IVA y valor total.
 * Devuelve la nueva posición vertical.
 */
export function dibujarTotales(
  documento: jsPDF,
  posicionY: number,
  factura: FacturaCompleta
): number {
  const porcentajeIva = Number(
    factura.detalles.find((detalle) => Number(detalle.porcentaje_iva) > 0)?.porcentaje_iva ?? 0
  );

  const totales: [string, string][] = [
    [`Subtotal IVA ${porcentajeIva}%`, formatearDinero(factura.subtotal_gravado)],
    ['Subtotal IVA 0%', formatearDinero(factura.subtotal_0)],
    ['Subtotal sin impuestos', formatearDinero(factura.subtotal)],
    ['Descuento', formatearDinero(factura.descuento)],
    [`IVA ${porcentajeIva}%`, formatearDinero(factura.iva)],
    ['Propina', formatearDinero(factura.propina)]
  ];

  const posicionX = MARGEN + ANCHO - 85;
  documento.setFontSize(9);
  documento.setFont('helvetica', 'normal');
  documento.setTextColor(34, 34, 34);

  for (const [etiqueta, valor] of totales) {
    documento.rect(posicionX, posicionY, 85, 7);
    documento.text(etiqueta, posicionX + 2, posicionY + 4.8);
    documento.text(valor, posicionX + 83, posicionY + 4.8, { align: 'right' });
    posicionY += 7;
  }

  documento.setFillColor(...AZUL);
  documento.rect(posicionX, posicionY, 85, 8, 'F');
  documento.setFont('helvetica', 'bold');
  documento.setFontSize(11);
  documento.setTextColor(255, 255, 255);
  documento.text('VALOR TOTAL', posicionX + 2, posicionY + 5.5);
  documento.text(formatearDinero(factura.total), posicionX + 83, posicionY + 5.5, {
    align: 'right'
  });

  return posicionY + 20;
}
