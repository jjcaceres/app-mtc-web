import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PageChangedEvent, PaginationModule } from 'ngx-bootstrap/pagination';
import { UbigeoService } from '../../../shared/services/ubigeo.service';
import { CentroMedicoService } from '../../../features/centros-medicos/services/centro-medico.service';
import { Departamento, Provincia, Distrito } from '../../../shared/models/ubigeo.model';
import { EntidadBusqueda } from '../../../shared/models/entidad-busqueda.model';
import { PageMem } from '../../../shared/models/page.model';

@Component({
  selector: 'app-centros-medicos-consulta',
  imports: [CommonModule, FormsModule, PaginationModule],
  templateUrl: './centros-medicos-consulta.component.html',
})
export class CentrosMedicosConsultaComponent implements OnInit {
  private ubigeoService = inject(UbigeoService);
  private centroMedicoService = inject(CentroMedicoService);
  private cdr = inject(ChangeDetectorRef);

  depCodSel = '';
  provCodSel = '';
  distCodSel = '';

  departamentos: Departamento[] = [];
  provincias: Provincia[] = [];
  distritos: Distrito[] = [];

  resultado: PageMem<EntidadBusqueda> = {
    content: [], pageNumber: 0, pageSize: 10, totalElements: 0, totalPages: 0,
  };
  size = 10;
  buscado = false;

  ngOnInit(): void {
    this.ubigeoService.getDepartamentos().subscribe({
      next: (res) => {
        this.departamentos = [...res];
        this.cdr.detectChanges();
      },
      error: () => {},
    });
  }

  onDepartamentoChange(): void {
    this.provCodSel = '';
    this.distCodSel = '';
    this.provincias = [];
    this.distritos = [];
    if (!this.depCodSel) return;
    this.ubigeoService.getProvincias(this.depCodSel).subscribe({
      next: (res) => {
        this.provincias = [...res];
        this.cdr.detectChanges();
      },
      error: () => {},
    });
  }

  onProvinciaChange(): void {
    this.distCodSel = '';
    this.distritos = [];
    if (!this.provCodSel) return;
    this.ubigeoService.getDistritos(this.provCodSel).subscribe({
      next: (res) => {
        this.distritos = [...res];
        this.cdr.detectChanges();
      },
      error: () => {},
    });
  }

  buscar(pagina = 0): void {
    this.centroMedicoService
      .buscar(this.depCodSel, this.provCodSel, this.distCodSel, pagina, this.size)
      .subscribe({
        next: (res) => {
          this.resultado = res;
          this.buscado = true;
          this.cdr.detectChanges();
        },
        error: () => {},
      });
  }

  limpiar(): void {
    this.depCodSel = '';
    this.provCodSel = '';
    this.distCodSel = '';
    this.provincias = [];
    this.distritos = [];
    this.resultado = { content: [], pageNumber: 0, pageSize: 10, totalElements: 0, totalPages: 0 };
    this.buscado = false;
    this.cdr.detectChanges();
  }

  pageChanged(event: PageChangedEvent): void {
    this.buscar(event.page - 1);
  }
}
