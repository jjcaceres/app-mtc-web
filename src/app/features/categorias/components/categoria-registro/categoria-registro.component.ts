import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Categoria } from '../../models/categoria';
import { CategoriaService } from '../../services/categoria.service';

@Component({
  selector: 'app-categoria-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './categoria-registro.component.html',
  styleUrl: './categoria-registro.component.css',
})
export class CategoriaRegistroComponent implements OnInit {

  public frmCategoria!: FormGroup;
  public categorias: Categoria[] = [];
  public submitted = false;

  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  private activatedRoute = inject(ActivatedRoute);

  private categoriaService = inject(CategoriaService);

  private toastr = inject(ToastrService);
  private id?: number;


  constructor() {
    this.activatedRoute.params.subscribe({
      next: (parms) => {
        this.id = parms['id'];
        if (this.id) {
          this.findById(this.id);
        }
      },
    });
  }

  ngOnInit(): void {
    this.createForm();
  }
  cancelar() {
    this.router.navigate(['/home/categorias/listado']);
  }

  ngSubmit() {
    this.submitted = true;
    if (this.frmCategoria.invalid) {
      this.toastr.warning('Existen validaciones que cumplen con los datos del categoria', 'Alerta');
      return;
    }

    //console.log(this.frmCategoria.controls['nombre'].value);
    const categoria: Categoria = {
      //nombre: this.frmCategoria.controls['nombre'].value,
      nombreCorto: this.fp['nombreCorto'].value,
      nombreLargo: this.fp['nombreLargo'].value,
      estado: '1',
    };


    if (this.id) {
      this.categoriaService.update(this.id, categoria).subscribe({
        next: (res) => {

          this.toastr.success(res.message, 'Aviso');
        },
        error: (err) => {
          this.toastr.error('Error al actualizar el categoria', 'Error');
        },
      });
    } else {
      this.categoriaService.save(categoria).subscribe({
        next: (res) => {
          this.toastr.success(res.message, 'Aviso');
        },
        error: (err) => {
          this.toastr.error('Error al registrar el categoria', 'Error');
        },
      });
    }
  }

  findById(id: number) {
    this.categoriaService.findById(id).subscribe({
      next: (res) => {
        //console.log(res);
        this.fp['nombreCorto'].setValue(res.nombreCorto);
        this.fp['nombreLargo'].setValue(res.nombreLargo);
      },
      error(err) {},
      complete() {},
    });
  }

  createForm() {
    this.frmCategoria = this.fb.group({
      nombreCorto: [
        'Cat 5x',
        [Validators.required, Validators.minLength(3), Validators.maxLength(10)],
      ],
      nombreLargo: [
        'Categoría 5x',
        [Validators.required, Validators.minLength(10), Validators.maxLength(20)],
      ],
    });
  }

  get fp(): { [key: string]: AbstractControl } {
    return this.frmCategoria.controls;
  }
}
