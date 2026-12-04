import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiService } from './api.service';
import { YearReview, YearReviewItem, YearStart } from './models';

@Injectable({ providedIn: 'root' })
export class YearService {
  private readonly api = inject(ApiService);

  review(): Observable<YearReview> {
    return this.api.get<YearReview>('/admin/year/review').pipe(map(response => response.data));
  }

  forcePass(studentId: number): Observable<YearReviewItem> {
    return this.api.post<YearReviewItem>(`/admin/year/force-pass/${studentId}`, {})
      .pipe(map(response => response.data));
  }

  startNew(): Observable<YearStart> {
    return this.api.post<YearStart>('/admin/year/start-new', {})
      .pipe(map(response => response.data));
  }
}
