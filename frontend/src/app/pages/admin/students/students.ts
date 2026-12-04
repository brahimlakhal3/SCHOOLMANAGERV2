import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { finalize, forkJoin } from 'rxjs';
import { FiliereService } from '../../../core/filiere.service';
import { Filiere, Student, StudentRequest } from '../../../core/models';
import { StudentService } from '../../../core/student.service';
import { ConfirmDialog } from '../../../shared/confirm-dialog';
import { Modal } from '../../../shared/modal';

@Component({
  selector: 'app-admin-students',
  imports: [FormsModule, Modal, ConfirmDialog],
  templateUrl: './students.html'
})
export class AdminStudents implements OnInit {
  private readonly studentService = inject(StudentService);
  private readonly filiereService = inject(FiliereService);

  readonly students = signal<Student[]>([]);
  readonly filieres = signal<Filiere[]>([]);
  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly activeFiliere = signal<number | 'all'>('all');
  readonly formOpen = signal(false);
  readonly editing = signal<Student | null>(null);
  readonly pendingDelete = signal<Student | null>(null);

  form = {
    fullName: '',
    email: '',
    password: '',
    filiereId: null as number | null
  };

  readonly filteredStudents = computed(() => {
    const filiere = this.activeFiliere();
    const students = this.students();
    return filiere === 'all'
      ? students
      : students.filter(student => student.filiereId === filiere);
  });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    forkJoin({
      students: this.studentService.list(),
      filieres: this.filiereService.list()
    })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ students, filieres }) => {
          this.students.set(students);
          this.filieres.set(filieres);
        },
        error: () => {}
      });
  }

  openCreate(): void {
    this.editing.set(null);
    this.form = { fullName: '', email: '', password: '', filiereId: null };
    this.formOpen.set(true);
  }

  openEdit(student: Student): void {
    this.editing.set(student);
    this.form = {
      fullName: student.fullName,
      email: student.email,
      password: '',
      filiereId: student.filiereId
    };
    this.formOpen.set(true);
  }

  closeForm(): void {
    this.formOpen.set(false);
    this.editing.set(null);
  }

  save(form: NgForm): void {
    if (form.invalid || this.form.filiereId === null || this.saving()) {
      return;
    }

    const request: StudentRequest = {
      fullName: this.form.fullName.trim(),
      email: this.form.email.trim(),
      password: this.form.password || undefined,
      filiereId: this.form.filiereId
    };

    const editing = this.editing();
    this.saving.set(true);

    const call = editing
      ? this.studentService.update(editing.id, request)
      : this.studentService.create(request);

    call.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => {
        this.closeForm();
        this.load();
      },
      error: () => {}
    });
  }

  confirmDelete(): void {
    const student = this.pendingDelete();
    if (!student) {
      return;
    }

    this.studentService.delete(student.id).subscribe({
      next: () => {
        this.pendingDelete.set(null);
        this.load();
      },
      error: () => {}
    });
  }
}
