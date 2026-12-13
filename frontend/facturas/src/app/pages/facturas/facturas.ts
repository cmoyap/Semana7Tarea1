import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Facturas as serviciofac} from '../../services/facturas'
import jsPDF from 'jspdf';
import { Empresa } from '../../interfaces/empresa';
import { FacturaCompleta } from '../../interfaces/factura-completa';
import { DetalleFactura } from '../../interfaces/detalle-factura';
import { Pago } from '../../interfaces/pago';
import { Columna } from '../../reportes/factura-pdf/tipos';
import { ANCHO, AZUL, GRIS, MARGEN } from '../../reportes/factura-pdf/constantes';

@Component({
  imports: [CommonModule],
  selector: 'app-facturas',
  styleUrl: './facturas.css',
  templateUrl: './facturas.html',
})
export class Facturas implements OnInit{

  constructor(private readonly facservice: serviciofac,
    private readonly cdr: ChangeDetectorRef
  ){}

  
  facturas:any[] = []
  empresas:Empresa[] = [] //------

  ngOnInit(): void {
    this.facservice.listarFacturas().subscribe(
      {
        next: lista =>{
          console.log(lista)
          this.facturas = lista
          this.cdr.detectChanges()
        },
        error: dato =>{
          console.log(dato)
          alert('No se logro cargar las facturas')
        }
      }
    )

    this.facservice.listarEmpresas().subscribe(
      {
        next: datos =>{
          this.empresas = datos
        }
      }
    )
  }
  imprimir(){
    window.print()
  }
  descargarPDF(id:number){

    this.facservice.obtenerFactura(id).subscribe(
      {
        next: factura => {
            const empresa = this.empresas.find(e=> e.id_empresa == factura.id_empresa)
            this.generarPDF(factura, empresa)
        }
      }
    )
  }

  generarPDF(f: FacturaCompleta, empresa?: Empresa): void {

    const doc = new jsPDF({ unit: 'mm', format: 'a4' });

    let y = 15;

    doc.setDrawColor(204, 204, 204);
    doc.setLineWidth(0.2);

    // ---------- Tabla reutilizable ----------
    const tabla = (columnas: Columna[], filas: string[][]): void => {
      doc.setFillColor(...AZUL);
      doc.rect(MARGEN, y, ANCHO, 8, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(255, 255, 255);

      let x = MARGEN;
      for (const c of columnas) {
        doc.text(c.titulo, x + c.ancho / 2, y + 5.3, { align: 'center' });
        x += c.ancho;
      }
      y += 8;

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(34, 34, 34);

      for (const fila of filas) {
        x = MARGEN;
        fila.forEach((celda, i) => {
          const c = columnas[i];
          const alinear = c.alinear ?? 'center';
          const tx = alinear === 'left' ? x + 2 : alinear === 'right' ? x + c.ancho - 2 : x + c.ancho / 2;
          doc.text(celda, tx, y + 5, { align: alinear });
          doc.rect(x, y, c.ancho, 7.5);
          x += c.ancho;
        });
        y += 7.5;
      }
      y += 6;
    };

    const subtitulo = (texto: string): void => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(...AZUL);
      doc.text(texto, MARGEN, y);
      y += 4;
    };

    // ---------- 1. Encabezado ----------
    doc.rect(MARGEN, y, 90, 50);
    doc.rect(MARGEN + 90, y, 90, 50);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.setTextColor(...AZUL);
    doc.text(f.nombre_comercial, MARGEN + 5, y + 9);

    doc.setFontSize(10);
    doc.setTextColor(34, 34, 34);
    doc.text(f.empresa, MARGEN + 5, y + 16);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text('Dirección: ' + f.direccion_matriz, MARGEN + 5, y + 22);
    doc.text('Teléfono: ' + (empresa?.telefono ?? ''), MARGEN + 5, y + 27);
    doc.text('Correo: ' + (empresa?.correo ?? ''), MARGEN + 5, y + 32);
    doc.text('Obligado a llevar contabilidad: ' + (empresa?.obligado_contabilidad ?? 'NO'), MARGEN + 5, y + 37);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(...AZUL);
    doc.text('FACTURA', MARGEN + 95, y + 9);

    const datos: [string, string][] = [
      ['RUC:', f.ruc],
      ['No.:', f.numero_factura],
      ['Emisión:', this.fecha(f.fecha_emision)],
      ['Ambiente:', empresa?.ambiente === '2' ? 'PRODUCCIÓN' : 'PRUEBAS'],
      ['Tipo emisión:', 'NORMAL'],
      ['Estado:', f.estado]
    ];

    let yd = y + 16;
    doc.setFontSize(9);
    doc.setTextColor(34, 34, 34);
    for (const [etq, valor] of datos) {
      doc.setFont('helvetica', 'bold');
      doc.text(etq, MARGEN + 95, yd);
      doc.setFont('helvetica', 'normal');
      doc.text(valor, MARGEN + 125, yd);
      yd += 5;
    }

    y += 58;

    // ---------- 2. Cliente ----------
    subtitulo('Datos del cliente');

    const celda = (etq: string, valor: string, x: number, w: number): void => {
      doc.setFillColor(...GRIS);
      doc.rect(x, y, 28, 8, 'FD');
      doc.rect(x + 28, y, w - 28, 8);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(34, 34, 34);
      doc.text(etq, x + 2, y + 5.3);
      doc.setFont('helvetica', 'normal');
      doc.text(valor ?? '', x + 30, y + 5.3);
    };

    celda('Cliente:', f.cliente, MARGEN, 90);
    celda('Identificación:', f.identificacion, MARGEN + 90, 90);
    y += 8;
    celda('Dirección:', f.direccion_cliente, MARGEN, 90);
    celda('Teléfono:', f.telefono_cliente, MARGEN + 90, 90);
    y += 8;
    celda('Correo:', f.correo_cliente, MARGEN, 180);
    y += 14;

    // ---------- 3. Detalle ----------
    subtitulo('Detalle de factura');

    tabla(
      [
        { titulo: 'Código', ancho: 18 },
        { titulo: 'Descripción', ancho: 62, alinear: 'left' },
        { titulo: 'Cant.', ancho: 16 },
        { titulo: 'P. unitario', ancho: 26, alinear: 'right' },
        { titulo: 'Descuento', ancho: 26, alinear: 'right' },
        { titulo: 'Subtotal', ancho: 32, alinear: 'right' }
      ],
      f.detalles.map((d:DetalleFactura) => [
        'P' + String(d.id_producto).padStart(3, '0'),
        d.descripcion,
        String(Number(d.cantidad)),
        this.dinero(d.precio_unitario),
        this.dinero(d.descuento),
        this.dinero(d.subtotal)
      ])
    );

    // ---------- 4. Totales ----------
    const pct = Number(f.detalles.find(d => Number(d.porcentaje_iva) > 0)?.porcentaje_iva ?? 0);

    const totales: [string, string][] = [
      [`Subtotal IVA ${pct}%`, this.dinero(f.subtotal_gravado)],
      ['Subtotal IVA 0%', this.dinero(f.subtotal_0)],
      ['Subtotal sin impuestos', this.dinero(f.subtotal)],
      ['Descuento', this.dinero(f.descuento)],
      [`IVA ${pct}%`, this.dinero(f.iva)],
      ['Propina', this.dinero(f.propina)]
    ];

    const xt = MARGEN + ANCHO - 85;
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(34, 34, 34);

    for (const [etq, valor] of totales) {
      doc.rect(xt, y, 85, 7);
      doc.text(etq, xt + 2, y + 4.8);
      doc.text(valor, xt + 83, y + 4.8, { align: 'right' });
      y += 7;
    }

    doc.setFillColor(...AZUL);
    doc.rect(xt, y, 85, 8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(255, 255, 255);
    doc.text('VALOR TOTAL', xt + 2, y + 5.5);
    doc.text(this.dinero(f.total), xt + 83, y + 5.5, { align: 'right' });
    y += 20;

    // ---------- 5. Forma de pago ----------
    subtitulo('Forma de pago');

    tabla(
      [
        { titulo: 'Forma de pago', ancho: 100, alinear: 'left' },
        { titulo: 'Valor', ancho: 40, alinear: 'right' },
        { titulo: 'Plazo', ancho: 40 }
      ],
      f.pagos.map((p: Pago) => [
        p.forma_pago,
        this.dinero(p.valor),
        p.plazo + ' ' + p.unidad_tiempo
      ])
    );

    // ---------- 6. Pie ----------
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text('Gracias por su compra. Documento de prueba sin validez tributaria.', 105, 285, { align: 'center' });

    // ---------- 7. Descargar ----------
    doc.save('Factura-' + f.numero_factura + '.pdf');
  }

  dinero(valor:string | number | null | undefined):string{
    return '$' + Number(valor ?? 0).toFixed(2)
  }

  fecha(valor:string):string{
    const [a,m,d] = valor.substring(0,10).split('-')
    return `${d}/${m}/${a}`
  }


}
