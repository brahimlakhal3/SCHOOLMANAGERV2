import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { AuthService } from './auth.service';
import { Role } from './models';
import { homeFor } from './roles';

function checkRole(role: Role): boolean | UrlTree {
  const auth = inject(AuthService);
  const router = inject(Router);
  const user = auth.user();

  if (!user) {
    return router.createUrlTree(['/login']);
  }
  if (user.role === role) {
    return true;
  }
  return router.createUrlTree([homeFor(user.role)]);
}

export const adminGuard: CanActivateFn = () => checkRole('ADMIN');
export const teacherGuard: CanActivateFn = () => checkRole('TEACHER');
export const studentGuard: CanActivateFn = () => checkRole('STUDENT');
