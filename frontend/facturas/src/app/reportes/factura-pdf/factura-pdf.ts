import jsPDF from 'jspdf';
import { Empresa } from '../../interfaces/empresa';
import { FacturaCompleta } from '../../interfaces/factura-completa';
import { dibujarEncabezado } from './secciones/encabezado';
import { dibujarCliente } from './secciones/cliente';
import { dibujarDetalle } from './secciones/detalle';
import { dibujarTotales } from './secciones/totales';
import { dibujarPagos } from './secciones/pagos';
import { dibujarPie } from './secciones/pie';

/**
 * Genera y descarga el reporte PDF de una factura.
 */
export function generarReporteFactura(factura: FacturaCompleta, empresa?: Empresa): void {
  const documento = new jsPDF({ unit: 'mm', format: 'a4' });

  documento.setDrawColor(204, 204, 204);
  documento.setLineWidth(0.2);

  let posicionY = 15;
  posicionY = dibujarEncabezado(documento, posicionY, factura, empresa);
  posicionY = dibujarCliente(documento, posicionY, factura);
  posicionY = dibujarDetalle(documento, posicionY, factura.detalles);
  posicionY = dibujarTotales(documento, posicionY, factura);
  dibujarPagos(documento, posicionY, factura.pagos);

  dibujarPie(documento);

  documento.save('Factura-' + factura.numero_factura + '.pdf');
}
