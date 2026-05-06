import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { EscuelaService } from '../escuelas/services/escuela.service';
import { CentroMedicoService } from '../centros-medicos/services/centro-medico.service';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  private escuelaService = inject(EscuelaService);
  private centroMedicoService = inject(CentroMedicoService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  totalEscuelas = 0;
  totalCentrosMedicos = 0;
  cargando = true;

  irEscuelas(): void { this.router.navigate(['/admin/escuelas/listado']); }
  irCentrosMedicos(): void { this.router.navigate(['/admin/centros-medicos/listado']); }

  ngOnInit(): void {
    this.escuelaService.findAll().subscribe({
      next: (data) => {
        this.totalEscuelas = data.length;
        this.cdr.detectChanges();
      },
      error: () => this.cdr.detectChanges(),
    });

    this.centroMedicoService.findAll().subscribe({
      next: (data) => {
        this.totalCentrosMedicos = data.length;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.cargando = false;
        this.cdr.detectChanges();
      },
    });
  }
}
