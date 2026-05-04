import { Inject, inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Profile } from '../models/profile';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  
  url = `${environment.API_SEG}/api/v1/auth/profile`;

  public httpClient = inject(HttpClient);

  getProfile(): Observable<Profile> {
    /*
    const headers = new HttpHeaders({
      Authorization:
        //'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjIsImlhdCI6MTc3NjIyMTk3MywiZXhwIjoxNzc3OTQ5OTczfQ.atIwujJSW0llLt12S9kUHZ6fAiRXPkrWRM9Q5Pxgc0Y',
        `Bearer ${sessionStorage.getItem('access_token')}`,
    });*/
    return this.httpClient.get<Profile>(this.url/*, { headers }*/);
  }
}
