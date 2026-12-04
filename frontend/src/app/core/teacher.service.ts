import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiService } from './api.service';
import { Teacher, TeacherRequest } from './models';

@Injectable({ providedIn: 'root' })
export class TeacherService {
  private readonly api = inject(ApiService);

  list(): Observable<Teacher[]> {
    return this.api.get<Teacher[]>('/admin/teachers').pipe(map(response => response.data));
  }

  create(request: TeacherRequest): Observable<Teacher> {
    return this.api.post<Teacher>('/admin/teachers', request)
      .pipe(map(response => response.data));
  }

  update(id: number, request: TeacherRequest): Observable<Teacher> {
    return this.api.put<Teacher>(`/admin/teachers/${id}`, request)
      .pipe(map(response => response.data));
  }

  delete(id: number): Observable<void> {
    return this.api.delete<void>(`/admin/teachers/${id}`).pipe(map(() => undefined));
  }
}
