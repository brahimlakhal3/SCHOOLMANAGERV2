import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiService } from './api.service';
import { Grade, Module, ModuleStudent } from './models';

@Injectable({ providedIn: 'root' })
export class TeacherPortalService {
  private readonly api = inject(ApiService);

  modules(): Observable<Module[]> {
    return this.api.get<Module[]>('/teacher/modules').pipe(map(response => response.data));
  }

  students(moduleId: number): Observable<ModuleStudent[]> {
    return this.api.get<ModuleStudent[]>(`/teacher/modules/${moduleId}/students`)
      .pipe(map(response => response.data));
  }

  saveGrade(request: { studentId: number; moduleId: number; value: number }): Observable<Grade> {
    return this.api.put<Grade>('/teacher/grades', request)
      .pipe(map(response => response.data));
  }
}
