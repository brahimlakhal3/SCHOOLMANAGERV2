import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { SessionStore } from './session.store';

export const credentialsInterceptor: HttpInterceptorFn = (request, next) => {
  const router = inject(Router);
  const session = inject(SessionStore);

  const withCredentials = request.clone({ withCredentials: true });

  return next(withCredentials).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && !withCredentials.url.includes('/auth/login')) {
        session.clear();
        router.navigate(['/login']);
      }
      return throwError(() => error);
    })
  );
};
