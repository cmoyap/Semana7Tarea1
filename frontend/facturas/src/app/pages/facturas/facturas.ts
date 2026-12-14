import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Facturas as serviciofac} from '../../services/facturas'
import { Empresa } from '../../interfaces/empresa';
import { generarReporteFactura } from '../../reportes/factura-pdf/factura-pdf';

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
            generarReporteFactura(factura, empresa)
        }
      }
    )
  }

}
