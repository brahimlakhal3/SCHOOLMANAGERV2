import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, catchError, finalize, map, of, tap } from 'rxjs';
import { ApiService } from './api.service';
import { AuthUser } from './models';
import { SessionStore } from './session.store';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiService);
  private readonly session = inject(SessionStore);
  private readonly router = inject(Router);

  readonly user = this.session.user.asReadonly();

  loadCurrentUser(): Observable<AuthUser | null> {
    return this.api.get<AuthUser>('/auth/me', true).pipe(
      map(response => response.data),
      tap(user => this.session.set(user)),
      catchError(() => {
        this.session.clear();
        return of(null);
      })
    );
  }

  login(email: string, password: string): Observable<AuthUser> {
    return this.api.post<AuthUser>('/auth/login', { email, password }, false, true).pipe(
      map(response => response.data),
      tap(user => this.session.set(user))
    );
  }

  logout(): void {
    this.api.post<void>('/auth/logout', {}, false, true).pipe(
      finalize(() => {
        this.session.clear();
        this.router.navigate(['/login']);
      })
    ).subscribe({ error: () => {} });
  }
}
