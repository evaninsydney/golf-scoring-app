import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { SharedData, LoginDataInterface, LoginResponseInterface } from '../shared/sharedData';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class dataService {
  private readonly http = inject(HttpClient);
  //private readonly loginApiUrl = inject(SharedData).loginURL;
  private readonly loginApiUrl = environment.loginAPI;
  private readonly loginApiUser = environment.loginAPIUser;

  constructor() {}

  LoginUser(loginData: LoginDataInterface): Observable<LoginResponseInterface> {
    console.log('Sending login data to API:', loginData);
    return this.http.post<LoginResponseInterface>(this.loginApiUser, loginData);
  }
}
