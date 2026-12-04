import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize, of, switchMap } from 'rxjs';
import { Module, ModuleStudent } from '../../../core/models';
import { TeacherPortalService } from '../../../core/teacher-portal.service';

@Component({
  selector: 'app-teacher-grades',
  imports: [RouterLink],
  templateUrl: './grades.html'
})
export class TeacherGrades implements OnInit {
  private readonly portal = inject(TeacherPortalService);
  private readonly route = inject(ActivatedRoute);

  readonly moduleId = Number(this.route.snapshot.paramMap.get('id'));
  readonly module = signal<Module | null>(null);
  readonly students = signal<ModuleStudent[]>([]);
  readonly grades = signal<Record<number, number | null>>({});
  readonly loading = signal(true);
  readonly savingId = signal<number | null>(null);

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);

    this.portal.modules()
      .pipe(
        switchMap(modules => {
          const found = modules.find(module => module.id === this.moduleId) ?? null;
          this.module.set(found);
          return found ? this.portal.students(found.id) : of<ModuleStudent[]>([]);
        }),
        finalize(() => this.loading.set(false))
      )
      .subscribe({
        next: students => {
          this.students.set(students);
          const grades: Record<number, number | null> = {};
          for (const student of students) {
            grades[student.studentId] = student.grade;
          }
          this.grades.set(grades);
        },
        error: () => {}
      });
  }

  onGradeInput(studentId: number, event: Event): void {
    const raw = (event.target as HTMLInputElement).value;
    let value: number | null = null;

    if (raw !== '') {
      const parsed = Number(raw);
      value = Number.isFinite(parsed) ? parsed : null;
    }

    this.grades.update(grades => ({ ...grades, [studentId]: value }));
  }

  isValid(value: number | null): boolean {
    return value !== null && Number.isFinite(value) && value >= 0 && value <= 20;
  }

  save(student: ModuleStudent): void {
    const value = this.grades()[student.studentId];

    if (value === null || !this.isValid(value) || this.savingId() !== null) {
      return;
    }

    this.savingId.set(student.studentId);
    this.portal.saveGrade({
      studentId: student.studentId,
      moduleId: this.moduleId,
      value
    })
      .pipe(finalize(() => this.savingId.set(null)))
      .subscribe({
        next: grade => this.grades.update(grades => ({
          ...grades,
          [student.studentId]: grade.value
        })),
        error: () => {}
      });
  }

  formatGrade(value: number | null): string {
    return value === null ? '—' : value.toFixed(2);
  }
}
