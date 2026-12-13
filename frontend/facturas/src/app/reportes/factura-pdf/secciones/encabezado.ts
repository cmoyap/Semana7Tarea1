import jsPDF from 'jspdf';
import { Empresa } from '../../../interfaces/empresa';
import { FacturaCompleta } from '../../../interfaces/factura-completa';
import { AZUL, MARGEN } from '../constantes';
import { formatearFecha } from '../formato';

/**
 * Dibuja el encabezado con los datos de la empresa y de la factura.
 * Devuelve la nueva posición vertical.
 */
export function dibujarEncabezado(
  documento: jsPDF,
  posicionY: number,
  factura: FacturaCompleta,
  empresa?: Empresa
): number {
  documento.rect(MARGEN, posicionY, 90, 50);
  documento.rect(MARGEN + 90, posicionY, 90, 50);

  documento.setFont('helvetica', 'bold');
  documento.setFontSize(18);
  documento.setTextColor(...AZUL);
  documento.text(factura.nombre_comercial, MARGEN + 5, posicionY + 9);

  documento.setFontSize(10);
  documento.setTextColor(34, 34, 34);
  documento.text(factura.empresa, MARGEN + 5, posicionY + 16);

  documento.setFont('helvetica', 'normal');
  documento.setFontSize(9);
  documento.text('Dirección: ' + factura.direccion_matriz, MARGEN + 5, posicionY + 22);
  documento.text('Teléfono: ' + (empresa?.telefono ?? ''), MARGEN + 5, posicionY + 27);
  documento.text('Correo: ' + (empresa?.correo ?? ''), MARGEN + 5, posicionY + 32);
  documento.text(
    'Obligado a llevar contabilidad: ' + (empresa?.obligado_contabilidad ?? 'NO'),
    MARGEN + 5,
    posicionY + 37
  );

  documento.setFont('helvetica', 'bold');
  documento.setFontSize(16);
  documento.setTextColor(...AZUL);
  documento.text('FACTURA', MARGEN + 95, posicionY + 9);

  const datos: [string, string][] = [
    ['RUC:', factura.ruc],
    ['No.:', factura.numero_factura],
    ['Emisión:', formatearFecha(factura.fecha_emision)],
    ['Ambiente:', empresa?.ambiente === '2' ? 'PRODUCCIÓN' : 'PRUEBAS'],
    ['Tipo emisión:', 'NORMAL'],
    ['Estado:', factura.estado]
  ];

  let posicionDatosY = posicionY + 16;
  documento.setFontSize(9);
  documento.setTextColor(34, 34, 34);
  for (const [etiqueta, valor] of datos) {
    documento.setFont('helvetica', 'bold');
    documento.text(etiqueta, MARGEN + 95, posicionDatosY);
    documento.setFont('helvetica', 'normal');
    documento.text(valor, MARGEN + 125, posicionDatosY);
    posicionDatosY += 5;
  }

  return posicionY + 58;
}
