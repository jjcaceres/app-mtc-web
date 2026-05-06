import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Departamento, Provincia, Distrito } from '../models/ubigeo.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UbigeoService {
  private http = inject(HttpClient);
  private urlUbigeo = environment.API_UBIGEO;

  getDepartamentos(): Observable<Departamento[]> {
    return this.http.get<Departamento[]>(`${this.urlUbigeo}/departamentos`);
  }

  getProvincias(depCod: string): Observable<Provincia[]> {
    return this.http.get<Provincia[]>(`${this.urlUbigeo}/departamentos/${depCod}/provincias`);
  }

  getDistritos(provCod: string): Observable<Distrito[]> {
    return this.http.get<Distrito[]>(`${this.urlUbigeo}/provincias/${provCod}/distritos`);
  }
}
