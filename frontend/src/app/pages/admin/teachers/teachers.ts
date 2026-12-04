import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { finalize, forkJoin, map, of, switchMap } from 'rxjs';
import { FiliereService } from '../../../core/filiere.service';
import { Filiere, Module, Teacher, TeacherRequest } from '../../../core/models';
import { TeacherService } from '../../../core/teacher.service';
import { ConfirmDialog } from '../../../shared/confirm-dialog';
import { Modal } from '../../../shared/modal';

interface ModuleGroup {
  filiere: Filiere;
  modules: Module[];
}

@Component({
  selector: 'app-admin-teachers',
  imports: [FormsModule, Modal, ConfirmDialog],
  templateUrl: './teachers.html'
})
export class AdminTeachers implements OnInit {
  private readonly teacherService = inject(TeacherService);
  private readonly filiereService = inject(FiliereService);

  readonly years = [1, 2, 3, 4, 5];
  readonly teachers = signal<Teacher[]>([]);
  readonly moduleGroups = signal<ModuleGroup[]>([]);
  readonly selectedIds = signal<Set<number>>(new Set());
  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly formOpen = signal(false);
  readonly editing = signal<Teacher | null>(null);
  readonly pendingDelete = signal<Teacher | null>(null);

  form = {
    fullName: '',
    email: '',
    password: ''
  };

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);

    forkJoin({
      teachers: this.teacherService.list(),
      filieres: this.filiereService.list()
    })
      .pipe(
        switchMap(({ teachers, filieres }) => {
          this.teachers.set(teachers);
          if (filieres.length === 0) {
            return of([] as ModuleGroup[]);
          }
          return forkJoin(filieres.map(filiere =>
            this.filiereService.modules(filiere.id).pipe(
              map(modules => ({ filiere, modules }))
            )
          ));
        }),
        finalize(() => this.loading.set(false))
      )
      .subscribe({
        next: groups => this.moduleGroups.set(groups),
        error: () => {}
      });
  }

  modulesForYear(group: ModuleGroup, year: number): Module[] {
    return group.modules.filter(module => module.year === year);
  }

  toggleModule(moduleId: number): void {
    this.selectedIds.update(ids => {
      const next = new Set(ids);
      if (next.has(moduleId)) {
        next.delete(moduleId);
      } else {
        next.add(moduleId);
      }
      return next;
    });
  }

  openCreate(): void {
    this.editing.set(null);
    this.form = { fullName: '', email: '', password: '' };
    this.selectedIds.set(new Set());
    this.formOpen.set(true);
  }

  openEdit(teacher: Teacher): void {
    this.editing.set(teacher);
    this.form = { fullName: teacher.fullName, email: teacher.email, password: '' };
    this.selectedIds.set(new Set(teacher.modules.map(module => module.id)));
    this.formOpen.set(true);
  }

  closeForm(): void {
    this.formOpen.set(false);
    this.editing.set(null);
  }

  save(form: NgForm): void {
    if (form.invalid || this.selectedIds().size === 0 || this.saving()) {
      return;
    }

    const request: TeacherRequest = {
      fullName: this.form.fullName.trim(),
      email: this.form.email.trim(),
      password: this.form.password || undefined,
      moduleIds: Array.from(this.selectedIds())
    };

    const editing = this.editing();
    this.saving.set(true);

    const call = editing
      ? this.teacherService.update(editing.id, request)
      : this.teacherService.create(request);

    call.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => {
        this.closeForm();
        this.load();
      },
      error: () => {}
    });
  }

  confirmDelete(): void {
    const teacher = this.pendingDelete();
    if (!teacher) {
      return;
    }

    this.teacherService.delete(teacher.id).subscribe({
      next: () => {
        this.pendingDelete.set(null);
        this.load();
      },
      error: () => {}
    });
  }
}
