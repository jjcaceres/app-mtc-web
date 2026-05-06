import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { EstadoPipe } from '../../../../shared/pipes/estado.pipe';
import { ToastrService } from 'ngx-toastr';
import { PageChangedEvent, PaginationModule } from 'ngx-bootstrap/pagination';
import Swal from 'sweetalert2';
import { EscuelaService } from '../../services/escuela.service';
import { Escuela } from '../../models/escuela.model';

@Component({
  selector: 'app-escuela-listado',
  imports: [CommonModule, PaginationModule, RouterLink, EstadoPipe],
  templateUrl: './escuela-listado.component.html',
  styleUrl: './escuela-listado.component.scss',
})
export class EscuelaListadoComponent implements OnInit {
  private escuelaService = inject(EscuelaService);
  private router = inject(Router);
  private toastr = inject(ToastrService);
  private cdr = inject(ChangeDetectorRef);

  escuelas: Escuela[] = [];
  escuelasItems: Escuela[] = [];
  itemsPerPage = 10;

  ngOnInit(): void {
    this.loadAll();
  }

  loadAll(): void {
    this.escuelaService.findAll().subscribe({
      next: (res) => {
        this.escuelas = [...res];
        this.escuelasItems = this.escuelas.slice(0, this.itemsPerPage);
        this.cdr.detectChanges();
      },
      error: () => this.toastr.error('Error al cargar escuelas', 'Error'),
    });
  }

  nuevo(): void {
    this.router.navigate(['/admin/escuelas/registro']);
  }

  modificar(escuela: Escuela): void {
    this.router.navigate(['/admin/escuelas/registro', escuela.escId]);
  }

  eliminar(escuela: Escuela): void {
    Swal.fire({
      title: '¿Eliminar escuela?',
      text: escuela.nomCentro,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        this.escuelaService.delete(escuela.escId).subscribe({
          next: () => {
            this.toastr.success('Escuela eliminada correctamente', 'Éxito');
            this.loadAll();
          },
          error: () => this.toastr.error('Error al eliminar la escuela', 'Error'),
        });
      }
    });
  }

  pageChanged(event: PageChangedEvent): void {
    const start = (event.page - 1) * event.itemsPerPage;
    this.escuelasItems = this.escuelas.slice(start, start + event.itemsPerPage);
  }
}
