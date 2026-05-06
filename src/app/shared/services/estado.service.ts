import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Estado } from '../models/estado.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class EstadoService {
  private http = inject(HttpClient);
  private url = `${environment.API_BASE}/v1/estados`;

  findAll(): Observable<Estado[]> {
    return this.http.get<Estado[]>(this.url);
  }
}
