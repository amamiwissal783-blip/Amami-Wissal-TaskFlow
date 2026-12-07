import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  isAdmin = signal(false);
  toggleAdmin(): void { this.isAdmin.update(value => !value); }
  setAdmin(value: boolean): void { this.isAdmin.set(value); }
}
