import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private url = `${environment.API_BASE}/v1/auth/validar`;

  validar(username: string, password: string): Observable<void> {
    return this.http.post<void>(this.url, { username, password });
  }
}
