import { Component, inject, OnInit, signal } from '@angular/core';
import { finalize, forkJoin } from 'rxjs';
import {
  StudentGrades as StudentGradesData,
  StudentProfile
} from '../../../core/models';
import { StudentPortalService } from '../../../core/student-portal.service';

@Component({
  selector: 'app-student-grades',
  templateUrl: './grades.html'
})
export class StudentGrades implements OnInit {
  private readonly portal = inject(StudentPortalService);

  readonly profile = signal<StudentProfile | null>(null);
  readonly grades = signal<StudentGradesData | null>(null);
  readonly loading = signal(true);

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    forkJoin({
      profile: this.portal.profile(),
      grades: this.portal.grades()
    })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ profile, grades }) => {
          this.profile.set(profile);
          this.grades.set(grades);
        },
        error: () => {}
      });
  }

  formatAverage(value: number | null): string {
    return value === null ? '—' : value.toFixed(2);
  }

  formatGrade(value: number | null): string {
    return value === null ? '—' : value.toFixed(2);
  }
}
