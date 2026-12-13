import jsPDF from 'jspdf';
import { FacturaCompleta } from '../../../interfaces/factura-completa';
import { MARGEN } from '../constantes';
import { dibujarCelda } from '../dibujo/celda';
import { dibujarSubtitulo } from '../dibujo/subtitulo';

/**
 * Dibuja los datos del cliente.
 * Devuelve la nueva posición vertical.
 */
export function dibujarCliente(
  documento: jsPDF,
  posicionY: number,
  factura: FacturaCompleta
): number {
  posicionY = dibujarSubtitulo(documento, posicionY, 'Datos del cliente');

  dibujarCelda(documento, posicionY, 'Cliente:', factura.cliente, MARGEN, 90);
  dibujarCelda(documento, posicionY, 'Identificación:', factura.identificacion, MARGEN + 90, 90);
  posicionY += 8;
  dibujarCelda(documento, posicionY, 'Dirección:', factura.direccion_cliente, MARGEN, 90);
  dibujarCelda(documento, posicionY, 'Teléfono:', factura.telefono_cliente, MARGEN + 90, 90);
  posicionY += 8;
  dibujarCelda(documento, posicionY, 'Correo:', factura.correo_cliente, MARGEN, 180);

  return posicionY + 14;
}
