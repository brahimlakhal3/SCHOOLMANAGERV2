import { Routes } from '@angular/router';
import { adminGuard, studentGuard, teacherGuard } from './core/guards';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(module => module.Login)
  },
  {
    path: 'admin',
    canActivate: [adminGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'students' },
      {
        path: 'students',
        loadComponent: () =>
          import('./pages/admin/students/students').then(module => module.AdminStudents)
      },
      {
        path: 'teachers',
        loadComponent: () =>
          import('./pages/admin/teachers/teachers').then(module => module.AdminTeachers)
      },
      {
        path: 'year',
        loadComponent: () =>
          import('./pages/admin/year/year').then(module => module.AdminYear)
      }
    ]
  },
  {
    path: 'teacher',
    canActivate: [teacherGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'modules' },
      {
        path: 'modules',
        loadComponent: () =>
          import('./pages/teacher/modules/modules').then(module => module.TeacherModules)
      },
      {
        path: 'modules/:id',
        loadComponent: () =>
          import('./pages/teacher/grades/grades').then(module => module.TeacherGrades)
      }
    ]
  },
  {
    path: 'student',
    canActivate: [studentGuard],
    loadComponent: () =>
      import('./pages/student/grades/grades').then(module => module.StudentGrades)
  },
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: '**', redirectTo: 'login' }
];
