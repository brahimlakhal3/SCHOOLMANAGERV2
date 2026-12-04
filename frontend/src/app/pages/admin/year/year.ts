import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { finalize } from 'rxjs';
import { YearReview, YearReviewItem, YearStart } from '../../../core/models';
import { YearService } from '../../../core/year.service';
import { ConfirmDialog } from '../../../shared/confirm-dialog';

@Component({
  selector: 'app-admin-year',
  imports: [ConfirmDialog],
  templateUrl: './year.html'
})
export class AdminYear implements OnInit {
  private readonly yearService = inject(YearService);

  readonly review = signal<YearReview | null>(null);
  readonly loading = signal(true);
  readonly starting = signal(false);
  readonly forcingId = signal<number | null>(null);
  readonly confirmOpen = signal(false);
  readonly lastStart = signal<YearStart | null>(null);

  readonly students = computed(() => this.review()?.students ?? []);
  readonly academicYear = computed(() => this.review()?.academicYear ?? '');
  readonly confirmMessage = computed(() =>
    `This will close ${this.academicYear()} and start the next academic year. ` +
    `Grades stay attached to the closed year.`);

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.yearService.review()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: review => this.review.set(review),
        error: () => {}
      });
  }

  forcePass(student: YearReviewItem): void {
    if (this.forcingId() !== null) {
      return;
    }

    this.forcingId.set(student.studentId);
    this.yearService.forcePass(student.studentId)
      .pipe(finalize(() => this.forcingId.set(null)))
      .subscribe({
        next: updated => this.review.update(review => review
          ? {
              ...review,
              students: review.students.map(item =>
                item.studentId === updated.studentId ? updated : item)
            }
          : review),
        error: () => {}
      });
  }

  startNewYear(): void {
    if (this.starting()) {
      return;
    }

    this.starting.set(true);
    this.yearService.startNew()
      .pipe(finalize(() => this.starting.set(false)))
      .subscribe({
        next: result => {
          this.confirmOpen.set(false);
          this.lastStart.set(result);
          this.load();
        },
        error: () => {}
      });
  }

  formatAverage(value: number | null): string {
    return value === null ? '—' : value.toFixed(2);
  }
}
