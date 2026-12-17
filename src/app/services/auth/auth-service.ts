import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import { LoginRequest } from '../../core/models/auth/LoginReuest';
import { Observable } from 'rxjs';
import { ApiResponse, AuthResponse } from '../../core/models/auth/AuthResponse ';

@Service()
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private apiUrl = `${environment.apiUrl}/Auth`;
  private storageKey = 'auth';

  currentUser = signal<AuthResponse | null>(this.getUser());

  login(data: LoginRequest): Observable<ApiResponse<AuthResponse>> {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.apiUrl}/login`, data);
  }

  setSession(res: AuthResponse): void {
    localStorage.setItem(this.storageKey, JSON.stringify(res));
    this.currentUser.set(res);
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  getUser(): AuthResponse | null {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : null;
  }

  getToken(): string | null {
    return this.getUser()?.accessToken ?? null;
  }

  isLoggedIn(): boolean {
    const user = this.getUser();
    return !!user && new Date(user.expiresAt) > new Date();
  }

  hasRole(...roles: string[]): boolean {
    const user = this.getUser();
    return !!user && user.roles.some(r => roles.includes(r));
  }
}
