import { Inject, inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Categoria } from '../models/categoria';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CategoriaService {

  url = `${environment.API_BASE}/v1/categorias`;

  public httpClient = inject(HttpClient);

  findAll(): Observable<Categoria[]> {
    return this.httpClient.get<Categoria[]>(this.url);
  }

  findById(id: number): Observable<Categoria> {
    return this.httpClient.get<Categoria>(`${this.url}/${id}`);
  }

  findByName(name: string): Observable<Categoria[]> {
    const url_local = `${this.url}/by-name?nombre=${name}`;
    return this.httpClient.get<Categoria[]>(url_local);
  }

  save(categoria: Categoria): Observable<any> {
    return this.httpClient.post<any>(this.url, categoria);
  }

  update(id: number,categoria: Categoria): Observable<any> {
    return this.httpClient.put<any>(`${this.url}/${id}`, categoria);
  }

   delete(id: number): Observable<any> {
    return this.httpClient.delete<any>(`${this.url}/${id}`);
  }
}
