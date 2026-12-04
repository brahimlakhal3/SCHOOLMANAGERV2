import { Injectable, signal } from '@angular/core';
import { AuthUser } from './models';

@Injectable({ providedIn: 'root' })
export class SessionStore {
  readonly user = signal<AuthUser | null>(null);

  set(user: AuthUser): void {
    this.user.set(user);
  }

  clear(): void {
    this.user.set(null);
  }
}
