import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export type UserRole = 'admin' | 'staff' | 'parent' | 'student';

export type LoginResponse = {
  accessToken: string;
  username: string;
  role: UserRole;
  expiresInSeconds: number;
};

const STORAGE_KEY = 'fmrschool_auth';

export type StoredAuth = {
  accessToken: string;
  username: string;
  role: UserRole;
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  readonly auth = signal<StoredAuth | null>(this.readStorage());

  constructor() {
    this.auth.set(this.readStorage());
  }

  private readStorage(): StoredAuth | null {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as StoredAuth;
    } catch {
      return null;
    }
  }

  getToken(): string | null {
    return this.auth()?.accessToken ?? null;
  }

  getRole(): UserRole | null {
    return this.auth()?.role ?? null;
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  login(username: string, password: string, role: UserRole): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${environment.apiBaseUrl}/api/auth/login`, { username, password, role })
      .pipe(
        tap((res) => {
          const stored: StoredAuth = {
            accessToken: res.accessToken,
            username: res.username,
            role: res.role,
          };
          sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
          this.auth.set(stored);
        }),
      );
  }

  logout(): void {
    sessionStorage.removeItem(STORAGE_KEY);
    this.auth.set(null);
    void this.router.navigateByUrl('/');
  }
}
