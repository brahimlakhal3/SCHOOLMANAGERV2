import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiService } from './api.service';
import { StudentGrades, StudentProfile } from './models';

@Injectable({ providedIn: 'root' })
export class StudentPortalService {
  private readonly api = inject(ApiService);

  profile(): Observable<StudentProfile> {
    return this.api.get<StudentProfile>('/student/me').pipe(map(response => response.data));
  }

  grades(): Observable<StudentGrades> {
    return this.api.get<StudentGrades>('/student/grades').pipe(map(response => response.data));
  }
}
