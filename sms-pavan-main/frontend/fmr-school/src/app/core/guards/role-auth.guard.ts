import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService, UserRole } from '../services/auth.service';

export const roleAuthGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const expected = route.data['role'] as UserRole | undefined;
  if (!auth.isAuthenticated()) {
    void router.navigate(['/login', expected ?? 'admin']);
    return false;
  }
  const actual = auth.getRole();
  if (expected && actual && actual !== expected) {
    void router.navigate(['/app', actual]);
    return false;
  }
  if (expected && !actual) {
    void router.navigate(['/login', expected]);
    return false;
  }
  return true;
};
