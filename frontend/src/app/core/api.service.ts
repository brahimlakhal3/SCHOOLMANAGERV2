import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, tap, throwError } from 'rxjs';
import { ApiResponse } from './models';
import { ToastService } from './toast.service';

const API_URL = 'http://localhost:8080/api';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly toast = inject(ToastService);

  get<T>(path: string, silent = false): Observable<ApiResponse<T>> {
    return this.http.get<ApiResponse<T>>(API_URL + path).pipe(
      tap(response => this.notify(response, silent, true)),
      catchError(error => this.fail(error, silent))
    );
  }

  post<T>(path: string, body: unknown, silent = false, quietSuccess = false): Observable<ApiResponse<T>> {
    return this.http.post<ApiResponse<T>>(API_URL + path, body).pipe(
      tap(response => this.notify(response, silent, quietSuccess)),
      catchError(error => this.fail(error, silent))
    );
  }

  put<T>(path: string, body: unknown, silent = false, quietSuccess = false): Observable<ApiResponse<T>> {
    return this.http.put<ApiResponse<T>>(API_URL + path, body).pipe(
      tap(response => this.notify(response, silent, quietSuccess)),
      catchError(error => this.fail(error, silent))
    );
  }

  delete<T>(path: string, silent = false, quietSuccess = false): Observable<ApiResponse<T>> {
    return this.http.delete<ApiResponse<T>>(API_URL + path).pipe(
      tap(response => this.notify(response, silent, quietSuccess)),
      catchError(error => this.fail(error, silent))
    );
  }

  private notify<T>(response: ApiResponse<T>, silent: boolean, quietSuccess = false): void {
    if (!silent && !(quietSuccess && response.success)) {
      this.toast.show(response.message, response.success ? 'success' : 'error');
    }
  }

  private fail(error: HttpErrorResponse, silent: boolean): Observable<never> {
    if (!silent) {
      this.toast.show(error.error?.message ?? 'Something went wrong', 'error');
    }
    return throwError(() => error);
  }
}
