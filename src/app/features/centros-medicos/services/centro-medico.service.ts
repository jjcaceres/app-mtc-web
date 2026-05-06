import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CentroMedico, CentroMedicoRequest } from '../models/centro-medico.model';
import { EntidadBusqueda } from '../../../shared/models/entidad-busqueda.model';
import { PageMem } from '../../../shared/models/page.model';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CentroMedicoService {
  private http = inject(HttpClient);
  private urlJersey = `${environment.API_BASE}/jersey/centros-medicos`;
  private urlAdmin = `${environment.API_BASE}/v1/centros-medicos`;

  buscar(depCod: string, provCod: string, distCod: string, page = 0, size = 10): Observable<PageMem<EntidadBusqueda>> {
    let params = new HttpParams().set('page', page).set('size', size);
    if (depCod) params = params.set('depCod', depCod);
    if (provCod) params = params.set('provCod', provCod);
    if (distCod) params = params.set('distCod', distCod);
    return this.http.get<PageMem<EntidadBusqueda>>(this.urlJersey, { params });
  }

  findAll(): Observable<CentroMedico[]> {
    return this.http.get<CentroMedico[]>(this.urlAdmin);
  }

  findById(id: number): Observable<CentroMedico> {
    return this.http.get<CentroMedico>(`${this.urlAdmin}/${id}`);
  }

  save(dto: CentroMedicoRequest): Observable<CentroMedico> {
    return this.http.post<CentroMedico>(this.urlAdmin, dto);
  }

  update(id: number, dto: CentroMedicoRequest): Observable<CentroMedico> {
    return this.http.put<CentroMedico>(`${this.urlAdmin}/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.urlAdmin}/${id}`);
  }
}
