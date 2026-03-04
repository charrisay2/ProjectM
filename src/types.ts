export type UserRole = 'ADMIN' | 'TEACHER' | 'STUDENT';

export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  role: UserRole;
  avatar?: string;
  // Student specific
  studentId?: string;
  major?: string;
  faculty?: string;
  gpa?: number;
  // Teacher specific
  teacherId?: string;
  department?: string;
}

export interface Class {
  id: string;
  name: string;
  code: string;
  teacherId: string;
  room: string;
  schedule: string;
  students: string[]; // Array of student IDs
  type?: 'Standard' | 'Advanced'; // Standard: Theo kế hoạch, Advanced: Học vượt
}

export interface AttendanceRecord {
  id: string;
  classId: string;
  studentId: string;
  date: string;
  status: 'Present' | 'Absent' | 'Late';
}

export interface Grade {
  id: string;
  classId: string;
  studentId: string;
  midterm: number;
  final: number;
  semester: string;
}

export interface Resource {
  id: string;
  classId: string;
  title: string;
  type: 'PDF' | 'DOC' | 'SLIDE';
  url: string;
  uploadDate: string;
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  category: 'Academic' | 'Finance' | 'General';
  content: string;
  priority?: 'High' | 'Medium' | 'Low';
}

export interface Invoice {
  id: string;
  title: string;
  amount: number;
  dueDate: string;
  status: 'Paid' | 'Unpaid';
}
