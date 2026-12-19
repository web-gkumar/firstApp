import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';


@Injectable({
  providedIn: 'root',
})
export class Auth {
  private apiUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

  googlelogin(data: any) {
    return this.http.post(`${this.apiUrl}/google-login`, data);
  }
  
  get token(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.token;
  }

  logout() {
    localStorage.removeItem('token');
  }

  updateProfile(data: any) {
    return this.http.put(`${this.apiUrl}/update-profile`, data);
  }




}
