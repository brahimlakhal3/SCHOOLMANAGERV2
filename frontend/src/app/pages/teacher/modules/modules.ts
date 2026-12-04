import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { Module } from '../../../core/models';
import { TeacherPortalService } from '../../../core/teacher-portal.service';

@Component({
  selector: 'app-teacher-modules',
  imports: [RouterLink],
  templateUrl: './modules.html'
})
export class TeacherModules implements OnInit {
  private readonly portal = inject(TeacherPortalService);

  readonly modules = signal<Module[]>([]);
  readonly loading = signal(true);

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.portal.modules()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: modules => this.modules.set(modules),
        error: () => {}
      });
  }
}
