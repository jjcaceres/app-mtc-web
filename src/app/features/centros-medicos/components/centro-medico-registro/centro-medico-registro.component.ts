import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CentroMedicoService } from '../../services/centro-medico.service';
import { EstadoService } from '../../../../shared/services/estado.service';
import { UbigeoService } from '../../../../shared/services/ubigeo.service';
import { Estado } from '../../../../shared/models/estado.model';
import { Departamento, Provincia, Distrito } from '../../../../shared/models/ubigeo.model';

@Component({
  selector: 'app-centro-medico-registro',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './centro-medico-registro.component.html',
  styleUrl: './centro-medico-registro.component.scss',
})
export class CentroMedicoRegistroComponent implements OnInit {
  private fb = inject(FormBuilder);
  private centroMedicoService = inject(CentroMedicoService);
  private estadoService = inject(EstadoService);
  private ubigeoService = inject(UbigeoService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private toastr = inject(ToastrService);
  private cdr = inject(ChangeDetectorRef);

  id: number | null = null;
  submitted = false;

  estados: Estado[] = [];
  departamentos: Departamento[] = [];
  provincias: Provincia[] = [];
  distritos: Distrito[] = [];

  frmCentro = this.fb.group({
    numCentro: ['', [Validators.required, Validators.maxLength(11)]],
    nomCentro: ['', [Validators.required, Validators.maxLength(300)]],
    dirDomicilio: ['', Validators.maxLength(400)],
    telefono: ['', Validators.maxLength(20)],
    email: ['', [Validators.email, Validators.maxLength(100)]],
    depCod: ['', Validators.required],
    provCod: ['', Validators.required],
    distCod: ['', Validators.required],
    estCod: ['', Validators.required],
  });

  get fp() { return this.frmCentro.controls; }

  ngOnInit(): void {
    this.estadoService.findAll().subscribe({
      next: (res) => { this.estados = [...res]; this.cdr.detectChanges(); },
      error: () => {},
    });
    this.ubigeoService.getDepartamentos().subscribe({
      next: (res) => { this.departamentos = [...res]; this.cdr.detectChanges(); },
      error: () => {},
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = +idParam;
      this.centroMedicoService.findById(this.id).subscribe({
        next: (res) => {
          this.ubigeoService.getProvincias(res.depCod).subscribe({
            next: (provs) => { this.provincias = [...provs]; this.cdr.detectChanges(); },
          });
          this.ubigeoService.getDistritos(res.provCod).subscribe({
            next: (dists) => { this.distritos = [...dists]; this.cdr.detectChanges(); },
          });
          this.frmCentro.patchValue({
            numCentro: res.numCentro,
            nomCentro: res.nomCentro,
            dirDomicilio: res.dirDomicilio,
            telefono: res.telefono,
            email: res.email,
            depCod: res.depCod,
            provCod: res.provCod,
            distCod: res.distCod,
            estCod: res.estCod,
          });
          this.cdr.detectChanges();
        },
        error: () => this.toastr.error('No se encontró el centro médico', 'Error'),
      });
    }
  }

  onDepartamentoChange(): void {
    this.fp['provCod'].setValue('');
    this.fp['distCod'].setValue('');
    this.provincias = [];
    this.distritos = [];
    const depCod = this.fp['depCod'].value ?? '';
    if (!depCod) return;
    this.ubigeoService.getProvincias(depCod).subscribe({
      next: (res) => { this.provincias = [...res]; this.cdr.detectChanges(); },
      error: () => {},
    });
  }

  onProvinciaChange(): void {
    this.fp['distCod'].setValue('');
    this.distritos = [];
    const provCod = this.fp['provCod'].value ?? '';
    if (!provCod) return;
    this.ubigeoService.getDistritos(provCod).subscribe({
      next: (res) => { this.distritos = [...res]; this.cdr.detectChanges(); },
      error: () => {},
    });
  }

  guardar(): void {
    this.submitted = true;
    if (this.frmCentro.invalid) return;

    const dto = {
      numCentro: this.fp['numCentro'].value ?? '',
      nomCentro: this.fp['nomCentro'].value ?? '',
      dirDomicilio: this.fp['dirDomicilio'].value ?? '',
      telefono: this.fp['telefono'].value ?? '',
      email: this.fp['email'].value ?? '',
      distCod: this.fp['distCod'].value ?? '',
      estCod: this.fp['estCod'].value ?? '',
    };

    if (this.id) {
      this.centroMedicoService.update(this.id, dto).subscribe({
        next: () => {
          this.toastr.success('Centro médico actualizado correctamente', 'Éxito');
          this.router.navigate(['/admin/centros-medicos/listado']);
        },
        error: () => this.toastr.error('Error al actualizar el centro médico', 'Error'),
      });
    } else {
      this.centroMedicoService.save(dto).subscribe({
        next: () => {
          this.toastr.success('Centro médico registrado correctamente', 'Éxito');
          this.router.navigate(['/admin/centros-medicos/listado']);
        },
        error: () => this.toastr.error('Error al registrar el centro médico', 'Error'),
      });
    }
  }

  cancelar(): void {
    this.router.navigate(['/admin/centros-medicos/listado']);
  }
}
