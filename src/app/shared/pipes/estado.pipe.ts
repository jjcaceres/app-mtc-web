import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'estado',
  standalone: true,
})
export class EstadoPipe implements PipeTransform {
  transform(descripcion: string): string {
    if (!descripcion) return '';
    return descripcion.charAt(0).toUpperCase() + descripcion.slice(1).toLowerCase();
  }
}
