import jsPDF from 'jspdf';
import { DetalleFactura } from '../../../interfaces/detalle-factura';
import { dibujarSubtitulo } from '../dibujo/subtitulo';
import { dibujarTabla } from '../dibujo/tabla';
import { formatearDinero } from '../formato';

/**
 * Dibuja el detalle de productos de la factura.
 * Devuelve la nueva posición vertical.
 */
export function dibujarDetalle(
  documento: jsPDF,
  posicionY: number,
  detalles: DetalleFactura[]
): number {
  posicionY = dibujarSubtitulo(documento, posicionY, 'Detalle de factura');

  return dibujarTabla(
    documento,
    posicionY,
    [
      { titulo: 'Código', ancho: 18 },
      { titulo: 'Descripción', ancho: 62, alinear: 'left' },
      { titulo: 'Cant.', ancho: 16 },
      { titulo: 'P. unitario', ancho: 26, alinear: 'right' },
      { titulo: 'Descuento', ancho: 26, alinear: 'right' },
      { titulo: 'Subtotal', ancho: 32, alinear: 'right' }
    ],
    detalles.map((detalle) => [
      'P' + String(detalle.id_producto).padStart(3, '0'),
      detalle.descripcion,
      String(Number(detalle.cantidad)),
      formatearDinero(detalle.precio_unitario),
      formatearDinero(detalle.descuento),
      formatearDinero(detalle.subtotal)
    ])
  );
}
