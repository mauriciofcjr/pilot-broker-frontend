import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface LoginRequestDto { username: string; password: string; }
export interface LoginResponseDto { token: string; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _baseUrl = `${environment.apiUrl}/api/v1/auth`;
  
  isAuthenticated = signal<boolean>(!!localStorage.getItem('jwt_token'));

  constructor(private http: HttpClient) {}

  login(credentials: LoginRequestDto): Observable<LoginResponseDto> {
    return this.http.post<LoginResponseDto>(`${this._baseUrl}/login`, credentials).pipe(
      tap(res => {
        localStorage.setItem('jwt_token', res.token);
        this.isAuthenticated.set(true);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('jwt_token');
    this.isAuthenticated.set(false);
  }

  getToken(): string | null {
    return localStorage.getItem('jwt_token');
  }
}
