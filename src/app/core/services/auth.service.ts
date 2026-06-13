import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.production';
import { Observable } from 'rxjs';
import { LoginRequest } from '../../models/auth/login.request';
import { ApiResponse } from '../../models/api-response';
import { loginResponse } from '../../models/auth/login.response';
import { SignupResponse } from '../../models/auth/signup.response';
import { SignupRequest } from '../../models/auth/signup.request';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.apiUrl + '/auth'; 

  constructor(private http: HttpClient) {}

  // Signup
  signup(request: SignupRequest): Observable<ApiResponse<SignupResponse>>{
    return this.http.post<ApiResponse<SignupResponse>>(
      `${this.apiUrl}/signup`, 
      request)
  }

  // Login
  login(request: LoginRequest): Observable<ApiResponse<loginResponse>>{
    return this.http.post<ApiResponse<loginResponse>>(
      `${this.apiUrl}/login`, 
      request)
  }

  saveToken(token: string){
    localStorage.setItem("token", token);
  }

  saveUserClaims(userName: string, email: string){
    localStorage.setItem("userName", userName);
    localStorage.setItem("email", email);
  }

  getUserClaims(){
    return {
      userName: localStorage.getItem("userName"),
      email: localStorage.getItem("email")
    }
  }

  getToken(){
    localStorage.getItem("token");
  }

  logout(){
    localStorage.clear();
  }

  isLoggedIn(){
    return !!localStorage.getItem("token");
  }

  // Profile
  getProfile() {
    return this.http.get(
      `${this.apiUrl}/profile`
    );
  }

}
