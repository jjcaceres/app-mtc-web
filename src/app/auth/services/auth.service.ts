import { Inject, inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Token } from '../model/token';
import { Login } from '../model/login';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  url = `${environment.API_SEG}/api/v1/auth/login`;
  public httpClient = inject(HttpClient);

  login(login:Login): Observable<Token> {
    return this.httpClient.post<Token>(this.url,login);
  }
}
