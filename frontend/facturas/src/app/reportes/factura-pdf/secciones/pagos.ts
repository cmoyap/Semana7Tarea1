import jsPDF from 'jspdf';
import { Pago } from '../../../interfaces/pago';
import { dibujarSubtitulo } from '../dibujo/subtitulo';
import { dibujarTabla } from '../dibujo/tabla';
import { formatearDinero } from '../formato';

/**
 * Dibuja las formas de pago de la factura.
 * Devuelve la nueva posición vertical.
 */
export function dibujarPagos(
  documento: jsPDF,
  posicionY: number,
  pagos: Pago[]
): number {
  posicionY = dibujarSubtitulo(documento, posicionY, 'Forma de pago');

  return dibujarTabla(
    documento,
    posicionY,
    [
      { titulo: 'Forma de pago', ancho: 100, alinear: 'left' },
      { titulo: 'Valor', ancho: 40, alinear: 'right' },
      { titulo: 'Plazo', ancho: 40 }
    ],
    pagos.map((pago) => [
      pago.forma_pago,
      formatearDinero(pago.valor),
      pago.plazo + ' ' + pago.unidad_tiempo
    ])
  );
}
