import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Facturas as serviciofac} from '../../services/facturas'
import jsPDF from 'jspdf';
import { Empresa } from '../../interfaces/empresa';
import { FacturaCompleta } from '../../interfaces/factura-completa';
import { dibujarEncabezado } from '../../reportes/factura-pdf/secciones/encabezado';
import { dibujarCliente } from '../../reportes/factura-pdf/secciones/cliente';
import { dibujarDetalle } from '../../reportes/factura-pdf/secciones/detalle';
import { dibujarTotales } from '../../reportes/factura-pdf/secciones/totales';
import { dibujarPagos } from '../../reportes/factura-pdf/secciones/pagos';
import { dibujarPie } from '../../reportes/factura-pdf/secciones/pie';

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

    let posicionY = 15;

    doc.setDrawColor(204, 204, 204);
    doc.setLineWidth(0.2);

    // ---------- 1. Encabezado ----------
    posicionY = dibujarEncabezado(doc, posicionY, f, empresa);

    // ---------- 2. Cliente ----------
    posicionY = dibujarCliente(doc, posicionY, f);

    // ---------- 3. Detalle ----------
    posicionY = dibujarDetalle(doc, posicionY, f.detalles);

    // ---------- 4. Totales ----------
    posicionY = dibujarTotales(doc, posicionY, f);

    // ---------- 5. Forma de pago ----------
    posicionY = dibujarPagos(doc, posicionY, f.pagos);

    // ---------- 6. Pie ----------
    dibujarPie(doc);

    // ---------- 7. Descargar ----------
    doc.save('Factura-' + f.numero_factura + '.pdf');
  }

}
