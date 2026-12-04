export type Role = 'ADMIN' | 'TEACHER' | 'STUDENT';
export type StudentStatus = 'ACTIVE' | 'GRADUATED';

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface AuthUser {
  id: number;
  email: string;
  fullName: string;
  role: Role;
}

export interface Filiere {
  id: number;
  name: string;
}

export interface Module {
  id: number;
  name: string;
  year: number;
  filiereId: number;
  filiereName: string;
}

export interface Student {
  id: number;
  fullName: string;
  email: string;
  filiereId: number;
  filiereName: string;
  currentYear: number;
  status: StudentStatus;
  forcedPass: boolean;
}

export interface StudentRequest {
  fullName: string;
  email: string;
  password?: string;
  filiereId: number | null;
}

export interface Teacher {
  id: number;
  fullName: string;
  email: string;
  modules: Module[];
}

export interface TeacherRequest {
  fullName: string;
  email: string;
  password?: string;
  moduleIds: number[];
}

export interface Grade {
  id: number;
  studentId: number;
  moduleId: number;
  moduleName: string;
  value: number;
}

export interface ModuleStudent {
  studentId: number;
  fullName: string;
  email: string;
  grade: number | null;
}

export interface StudentProfile {
  id: number;
  fullName: string;
  email: string;
  filiereId: number;
  filiereName: string;
  currentYear: number;
  status: StudentStatus;
}

export interface StudentModuleGrade {
  moduleId: number;
  moduleName: string;
  year: number;
  grade: number | null;
}

export interface StudentGrades {
  studentId: number;
  fullName: string;
  filiereName: string;
  currentYear: number;
  status: StudentStatus;
  academicYear: string;
  modules: StudentModuleGrade[];
  average: number | null;
}

export interface YearReviewItem {
  studentId: number;
  fullName: string;
  filiereName: string;
  currentYear: number;
  average: number | null;
  gradesEntered: number;
  result: 'PASSED' | 'FAILED';
  forcedPass: boolean;
}

export interface YearReview {
  academicYear: string;
  students: YearReviewItem[];
}

export interface YearStart {
  closedYear: string;
  newYear: string;
  promoted: number;
  repeated: number;
  graduated: number;
}
