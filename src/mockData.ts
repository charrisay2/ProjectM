import { User, Class, Grade, Resource, Announcement, AttendanceRecord, Invoice } from './types';

export const mockUsers: User[] = [
  {
    id: 'admin-1',
    name: 'Quản trị viên Hệ thống',
    username: 'admin',
    email: 'admin@university.edu.vn',
    role: 'ADMIN',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'
  },
  {
    id: 'teacher-1',
    name: 'TS. Nguyễn Văn Bình',
    username: 'teacher1',
    email: 'binh.nv@university.edu.vn',
    role: 'TEACHER',
    teacherId: 'GV001',
    department: 'Khoa Công nghệ thông tin',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Teacher'
  },
  {
    id: 'student-1',
    name: 'Nguyễn Văn A',
    username: 'student1',
    email: 'vana.nguyen@university.edu.vn',
    role: 'STUDENT',
    studentId: 'SV2024001',
    major: 'Kỹ thuật phần mềm',
    faculty: 'Công nghệ thông tin',
    gpa: 3.85,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'
  },
  {
    id: 'student-2',
    name: 'Trần Thị B',
    username: 'student2',
    email: 'thib.tran@university.edu.vn',
    role: 'STUDENT',
    studentId: 'SV2024002',
    major: 'Kỹ thuật phần mềm',
    faculty: 'Công nghệ thông tin',
    gpa: 3.2,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Betty'
  }
];

export const mockClasses: Class[] = [
  {
    id: 'class-1',
    name: 'Phát triển Web nâng cao',
    code: 'IT402',
    teacherId: 'teacher-1',
    room: 'Lab 402',
    schedule: 'Thứ Hai (08:00 - 10:30)',
    students: ['student-1', 'student-2'],
    type: 'Standard'
  },
  {
    id: 'class-2',
    name: 'Hệ quản trị Cơ sở dữ liệu',
    code: 'IT201',
    teacherId: 'teacher-1',
    room: 'Phòng 201',
    schedule: 'Thứ Tư (13:00 - 15:30)',
    students: ['student-1'],
    type: 'Standard'
  },
  {
    id: 'class-3',
    name: 'Lập trình Java',
    code: 'IT301',
    teacherId: 'teacher-1',
    room: 'Lab 301',
    schedule: 'Thứ Hai (08:00 - 10:30)', // Conflict with class-1
    students: [],
    type: 'Standard'
  },
  {
    id: 'class-4',
    name: 'Mạng máy tính',
    code: 'IT305',
    teacherId: 'teacher-1',
    room: 'Phòng 405',
    schedule: 'Thứ Năm (07:00 - 09:30)',
    students: [],
    type: 'Standard'
  },
  {
    id: 'class-5',
    name: 'Trí tuệ nhân tạo',
    code: 'IT405',
    teacherId: 'teacher-1',
    room: 'Phòng 501',
    schedule: 'Thứ Sáu (09:00 - 11:30)',
    students: [],
    type: 'Advanced'
  },
  {
    id: 'class-6',
    name: 'An toàn thông tin',
    code: 'IT401',
    teacherId: 'teacher-1',
    room: 'Phòng 202',
    schedule: 'Thứ Tư (14:00 - 16:30)', // Partial conflict with class-2 (13:00-15:30)
    students: [],
    type: 'Advanced'
  },
  {
    id: 'class-7',
    name: 'Machine Learning Cơ bản',
    code: 'IT410',
    teacherId: 'teacher-1',
    room: 'Lab 405',
    schedule: 'Thứ Ba (08:00 - 10:30)',
    students: [],
    type: 'Advanced'
  }
];

export const mockGrades: Grade[] = [
  { id: 'g1', classId: 'class-1', studentId: 'student-1', midterm: 8.5, final: 9.0, semester: 'Học kỳ 1 - 2024' },
  { id: 'g2', classId: 'class-1', studentId: 'student-2', midterm: 7.0, final: 7.5, semester: 'Học kỳ 1 - 2024' }
];

export const mockResources: Resource[] = [
  { id: 'r1', classId: 'class-1', title: 'Giáo trình Web nâng cao', type: 'PDF', url: '#', uploadDate: '2024-02-10' },
  { id: 'r2', classId: 'class-1', title: 'Slide bài giảng chương 1', type: 'SLIDE', url: '#', uploadDate: '2024-02-12' }
];

export const mockAnnouncements: Announcement[] = [
  { id: '1', title: 'Lịch thi kết thúc học kỳ 1', date: '2024-05-20', category: 'Academic', content: 'Lịch thi chi tiết đã được cập nhật trên cổng thông tin.' },
  { id: '2', title: 'Thông báo nộp học phí bổ sung', date: '2024-05-18', category: 'Finance', content: 'Hạn chót nộp học phí là ngày 15/08.' }
];

export const mockAttendance: AttendanceRecord[] = [
  { id: 'att1', classId: 'class-1', studentId: 'student-1', date: '2024-02-15', status: 'Present' },
  { id: 'att2', classId: 'class-1', studentId: 'student-2', date: '2024-02-15', status: 'Absent' }
];

export const mockInvoices: Invoice[] = [
  {
    id: 'INV-001',
    title: 'Học phí Học kỳ 1 - 2024',
    amount: 15000000,
    dueDate: '2024-09-15',
    status: 'Paid'
  },
  {
    id: 'INV-002',
    title: 'Phí bảo hiểm y tế 2024',
    amount: 702000,
    dueDate: '2024-10-01',
    status: 'Unpaid'
  },
  {
    id: 'INV-003',
    title: 'Lệ phí thi chứng chỉ tiếng Anh',
    amount: 1200000,
    dueDate: '2024-11-20',
    status: 'Unpaid'
  }
];
