import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiService } from './api.service';
import { Student, StudentRequest } from './models';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private readonly api = inject(ApiService);

  list(): Observable<Student[]> {
    return this.api.get<Student[]>('/admin/students').pipe(map(response => response.data));
  }

  create(request: StudentRequest): Observable<Student> {
    return this.api.post<Student>('/admin/students', request)
      .pipe(map(response => response.data));
  }

  update(id: number, request: StudentRequest): Observable<Student> {
    return this.api.put<Student>(`/admin/students/${id}`, request)
      .pipe(map(response => response.data));
  }

  delete(id: number): Observable<void> {
    return this.api.delete<void>(`/admin/students/${id}`).pipe(map(() => undefined));
  }
}
