import { ChangeDetectorRef, Component, inject, OnInit, TemplateRef } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import Swal from 'sweetalert2';
import { PageChangedEvent, PaginationModule } from 'ngx-bootstrap/pagination';
import { FormControl, FormsModule } from '@angular/forms';
import { CommonModule, UpperCasePipe } from '@angular/common';
import { CategoriaService } from '../../services/categoria.service';
import { Categoria } from '../../models/categoria';

@Component({
  selector: 'app-categoria-listado',
  imports: [
    CommonModule,
    FormsModule,
    UpperCasePipe,
    PaginationModule
  ],
  providers: [
    BsModalService
  ],
  templateUrl: './categoria-listado.component.html',
  styleUrl: './categoria-listado.component.css',
})
export class CategoriaListadoComponent implements OnInit {
  private categoriaService = inject(CategoriaService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  private toastr = inject(ToastrService);
  private modalService = inject(BsModalService);
  public categoriaSelect?: Categoria;
  public categorias: Categoria[] = [];
  public categoriasItems: Categoria[] = [];

  modalRef?: BsModalRef;
  public itemsPerPage:number=10;

  nombre: string = '';

  ngOnInit(): void {
    this.findByName();
  }

  ngSubmit() {
    this.findByName();
  }

  nuevo() {
    this.router.navigate(['/home/categorias/registro']);
  }
  limpiar() {
    this.nombre = '';
    this.findByName();
  }

  modificar(categoria?: Categoria) {
    this.router.navigate(['/home/categorias/registro', categoria?.id]);
  }

  eliminar(categoria?: Categoria) {
    if (!categoria || !categoria.id) {
      return;
    }

    Swal.fire({
      title: 'Alerta de eliminación',
      text: ' Categoria ' + categoria.nombreLargo,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Si',
      cancelButtonText: 'No',
    }).then((result) => {
      if (result.isConfirmed) {
        //confirm();
        this.categoriaService.delete(categoria?.id ?? 0).subscribe({
          next: (res) => {
            //console.log(res);
            this.toastr.success('Exito al eliminar el categoria', 'Aviso');
            this.getAll();
            //this.categorias = this.categorias.filter((p) => p.id != categoria.id);
          },
          error: (err) => {
            this.toastr.error('Error al eliminar el categoria', 'Error');
          },
        });
      }
    });
  }

  getAll() {
    this.categoriaService.findAll().subscribe({
      next: (res) => {
        //console.log(res);
        this.categorias = [...res];
        this.cdr.detectChanges();
        this.toastr.info('Actualmente tenemos ' + this.categorias.length + ' categorias');
      },
      error(err) {},
      complete() {},
    });
  }

  findByName() {
    this.categoriaService.findByName(this.nombre).subscribe({
      next: (res) => {
        //console.log(res);
        this.categorias = [...res];
        this.categoriasItems = this.categorias.slice(0, this.itemsPerPage);
        this.cdr.detectChanges();
      },
      error(err) {},
      complete() {},
    });
  }

  pageChanged(event: PageChangedEvent): void {
    const startItem = (event.page - 1) * event.itemsPerPage;
    const endItem = event.page * event.itemsPerPage;
    this.categoriasItems = this.categorias.slice(startItem, endItem);
  }

  openModal(template: TemplateRef<void>, categoria: Categoria) {
    this.categoriaSelect = categoria;
    this.modalRef = this.modalService.show(template);
  }

}
