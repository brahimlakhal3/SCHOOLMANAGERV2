import { Role } from './models';

const homes: Record<Role, string> = {
  ADMIN: '/admin/students',
  TEACHER: '/teacher/modules',
  STUDENT: '/student'
};

export function homeFor(role: Role): string {
  return homes[role];
}
