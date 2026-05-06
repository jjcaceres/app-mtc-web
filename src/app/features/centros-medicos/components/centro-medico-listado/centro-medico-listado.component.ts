import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { PageChangedEvent, PaginationModule } from 'ngx-bootstrap/pagination';
import Swal from 'sweetalert2';
import { CentroMedicoService } from '../../services/centro-medico.service';
import { CentroMedico } from '../../models/centro-medico.model';

@Component({
  selector: 'app-centro-medico-listado',
  imports: [CommonModule, PaginationModule, RouterLink],
  templateUrl: './centro-medico-listado.component.html',
  styleUrl: './centro-medico-listado.component.scss',
})
export class CentroMedicoListadoComponent implements OnInit {
  private centroMedicoService = inject(CentroMedicoService);
  private router = inject(Router);
  private toastr = inject(ToastrService);
  private cdr = inject(ChangeDetectorRef);

  centrosMedicos: CentroMedico[] = [];
  centrosMedicosItems: CentroMedico[] = [];
  itemsPerPage = 10;

  ngOnInit(): void {
    this.loadAll();
  }

  loadAll(): void {
    this.centroMedicoService.findAll().subscribe({
      next: (res) => {
        this.centrosMedicos = [...res];
        this.centrosMedicosItems = this.centrosMedicos.slice(0, this.itemsPerPage);
        this.cdr.detectChanges();
      },
      error: () => this.toastr.error('Error al cargar centros médicos', 'Error'),
    });
  }

  nuevo(): void {
    this.router.navigate(['/admin/centros-medicos/registro']);
  }

  modificar(cm: CentroMedico): void {
    this.router.navigate(['/admin/centros-medicos/registro', cm.cmId]);
  }

  eliminar(cm: CentroMedico): void {
    Swal.fire({
      title: '¿Eliminar centro médico?',
      text: cm.nomCentro,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        this.centroMedicoService.delete(cm.cmId).subscribe({
          next: () => {
            this.toastr.success('Centro médico eliminado correctamente', 'Éxito');
            this.loadAll();
          },
          error: () => this.toastr.error('Error al eliminar el centro médico', 'Error'),
        });
      }
    });
  }

  pageChanged(event: PageChangedEvent): void {
    const start = (event.page - 1) * event.itemsPerPage;
    this.centrosMedicosItems = this.centrosMedicos.slice(start, start + event.itemsPerPage);
  }
}
