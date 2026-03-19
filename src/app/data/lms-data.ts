export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: 'student' | 'teacher' | 'admin';
  studentId?: string;
  department?: string;
  semester?: number;
  profileImage?: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  teacherId: string;
  teacherName: string;
  semester: number;
  credits: number;
}

export interface Assignment {
  id: string;
  courseId: string;
  courseName: string;
  title: string;
  description: string;
  dueDate: string;
  maxMarks: number;
  attachments?: string[];
  status: 'pending' | 'submitted' | 'graded';
  submissionDate?: string;
  marksObtained?: number;
  feedback?: string;
}

export interface Attendance {
  id: string;
  studentId: string;
  courseId: string;
  courseName: string;
  date: string;
  status: 'present' | 'absent' | 'late';
}

export interface FeeRecord {
  id: string;
  studentId: string;
  semester: number;
  tuitionFee: number;
  libraryFee: number;
  labFee: number;
  totalFee: number;
  paidAmount: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
}

export interface InternalMarks {
  id: string;
  studentId: string;
  courseId: string;
  courseName: string;
  test1: number;
  test2: number;
  assignment: number;
  attendance: number;
  total: number;
  maxMarks: number;
}

export interface Result {
  id: string;
  studentId: string;
  semester: number;
  courseId: string;
  courseName: string;
  credits: number;
  internalMarks: number;
  externalMarks: number;
  totalMarks: number;
  grade: string;
  status: 'pass' | 'fail';
}

export interface TimetableSlot {
  id: string;
  day: string;
  time: string;
  courseId: string;
  courseName: string;
  teacherName: string;
  room: string;
  semester: number;
}

export interface Notice {
  id: string;
  title: string;
  description: string;
  category: 'general' | 'academic' | 'exam' | 'event';
  date: string;
  postedBy: string;
  priority: 'low' | 'medium' | 'high';
}

// Mock Users
export const users: User[] = [
  {
    id: '1',
    email: 'student@lms.com',
    password: 'password',
    name: 'John Doe',
    role: 'student',
    studentId: 'STU2024001',
    department: 'Computer Science',
    semester: 5,
    profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
  },
  {
    id: '2',
    email: 'teacher@lms.com',
    password: 'password',
    name: 'Dr. Sarah Johnson',
    role: 'teacher',
    department: 'Computer Science',
    profileImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
  },
  {
    id: '3',
    email: 'admin@lms.com',
    password: 'password',
    name: 'Admin User',
    role: 'admin',
    department: 'Administration',
    profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
  },
];

// Mock Courses
export const courses: Course[] = [
  { id: '1', code: 'CS501', name: 'Data Structures & Algorithms', teacherId: '2', teacherName: 'Dr. Sarah Johnson', semester: 5, credits: 4 },
  { id: '2', code: 'CS502', name: 'Database Management Systems', teacherId: '2', teacherName: 'Dr. Sarah Johnson', semester: 5, credits: 4 },
  { id: '3', code: 'CS503', name: 'Operating Systems', teacherId: '2', teacherName: 'Dr. Sarah Johnson', semester: 5, credits: 3 },
  { id: '4', code: 'CS504', name: 'Computer Networks', teacherId: '2', teacherName: 'Dr. Sarah Johnson', semester: 5, credits: 3 },
  { id: '5', code: 'CS505', name: 'Software Engineering', teacherId: '2', teacherName: 'Dr. Sarah Johnson', semester: 5, credits: 3 },
];

// Mock Assignments
export const assignments: Assignment[] = [
  {
    id: '1',
    courseId: '1',
    courseName: 'Data Structures & Algorithms',
    title: 'Binary Tree Implementation',
    description: 'Implement a binary search tree with insert, delete, and search operations.',
    dueDate: '2026-02-15',
    maxMarks: 20,
    status: 'submitted',
    submissionDate: '2026-02-14',
    marksObtained: 18,
    feedback: 'Excellent work! Good implementation.',
  },
  {
    id: '2',
    courseId: '2',
    courseName: 'Database Management Systems',
    title: 'SQL Query Assignment',
    description: 'Write complex SQL queries for the given database schema.',
    dueDate: '2026-02-20',
    maxMarks: 25,
    status: 'pending',
  },
  {
    id: '3',
    courseId: '3',
    courseName: 'Operating Systems',
    title: 'Process Scheduling Algorithms',
    description: 'Implement FCFS, SJF, and Round Robin scheduling algorithms.',
    dueDate: '2026-02-25',
    maxMarks: 30,
    status: 'pending',
  },
];

// Mock Attendance
export const attendance: Attendance[] = [
  { id: '1', studentId: '1', courseId: '1', courseName: 'Data Structures & Algorithms', date: '2026-02-01', status: 'present' },
  { id: '2', studentId: '1', courseId: '1', courseName: 'Data Structures & Algorithms', date: '2026-02-03', status: 'present' },
  { id: '3', studentId: '1', courseId: '1', courseName: 'Data Structures & Algorithms', date: '2026-02-05', status: 'absent' },
  { id: '4', studentId: '1', courseId: '2', courseName: 'Database Management Systems', date: '2026-02-02', status: 'present' },
  { id: '5', studentId: '1', courseId: '2', courseName: 'Database Management Systems', date: '2026-02-04', status: 'present' },
];

// Mock Fee Records
export const feeRecords: FeeRecord[] = [
  {
    id: '1',
    studentId: '1',
    semester: 5,
    tuitionFee: 5000,
    libraryFee: 500,
    labFee: 800,
    totalFee: 6300,
    paidAmount: 6300,
    dueDate: '2026-01-15',
    status: 'paid',
  },
  {
    id: '2',
    studentId: '1',
    semester: 6,
    tuitionFee: 5000,
    libraryFee: 500,
    labFee: 800,
    totalFee: 6300,
    paidAmount: 3000,
    dueDate: '2026-07-15',
    status: 'pending',
  },
];

// Mock Internal Marks
export const internalMarks: InternalMarks[] = [
  { id: '1', studentId: '1', courseId: '1', courseName: 'Data Structures & Algorithms', test1: 18, test2: 20, assignment: 18, attendance: 9, total: 65, maxMarks: 75 },
  { id: '2', studentId: '1', courseId: '2', courseName: 'Database Management Systems', test1: 15, test2: 17, assignment: 20, attendance: 10, total: 62, maxMarks: 75 },
  { id: '3', studentId: '1', courseId: '3', courseName: 'Operating Systems', test1: 16, test2: 18, assignment: 19, attendance: 8, total: 61, maxMarks: 75 },
];

// Mock Results
export const results: Result[] = [
  { id: '1', studentId: '1', semester: 4, courseId: '1', courseName: 'Data Structures & Algorithms', credits: 4, internalMarks: 65, externalMarks: 70, totalMarks: 135, grade: 'A', status: 'pass' },
  { id: '2', studentId: '1', semester: 4, courseId: '2', courseName: 'Database Management Systems', credits: 4, internalMarks: 62, externalMarks: 68, totalMarks: 130, grade: 'A', status: 'pass' },
  { id: '3', studentId: '1', semester: 4, courseId: '3', courseName: 'Operating Systems', credits: 3, internalMarks: 61, externalMarks: 65, totalMarks: 126, grade: 'B+', status: 'pass' },
];

// Mock Timetable
export const timetable: TimetableSlot[] = [
  { id: '1', day: 'Monday', time: '09:00 AM - 10:00 AM', courseId: '1', courseName: 'Data Structures & Algorithms', teacherName: 'Dr. Sarah Johnson', room: 'Room 301', semester: 5 },
  { id: '2', day: 'Monday', time: '10:00 AM - 11:00 AM', courseId: '2', courseName: 'Database Management Systems', teacherName: 'Dr. Sarah Johnson', room: 'Room 302', semester: 5 },
  { id: '3', day: 'Tuesday', time: '09:00 AM - 10:00 AM', courseId: '3', courseName: 'Operating Systems', teacherName: 'Dr. Sarah Johnson', room: 'Room 301', semester: 5 },
  { id: '4', day: 'Tuesday', time: '11:00 AM - 12:00 PM', courseId: '4', courseName: 'Computer Networks', teacherName: 'Dr. Sarah Johnson', room: 'Room 303', semester: 5 },
  { id: '5', day: 'Wednesday', time: '10:00 AM - 11:00 AM', courseId: '5', courseName: 'Software Engineering', teacherName: 'Dr. Sarah Johnson', room: 'Room 304', semester: 5 },
  { id: '6', day: 'Thursday', time: '09:00 AM - 10:00 AM', courseId: '1', courseName: 'Data Structures & Algorithms', teacherName: 'Dr. Sarah Johnson', room: 'Room 301', semester: 5 },
  { id: '7', day: 'Friday', time: '10:00 AM - 11:00 AM', courseId: '2', courseName: 'Database Management Systems', teacherName: 'Dr. Sarah Johnson', room: 'Room 302', semester: 5 },
];

// Mock Notices
export const notices: Notice[] = [
  {
    id: '1',
    title: 'Mid-Semester Examination Schedule',
    description: 'Mid-semester examinations will be conducted from February 20-25, 2026. Please check the detailed schedule on the notice board.',
    category: 'exam',
    date: '2026-02-05',
    postedBy: 'Admin',
    priority: 'high',
  },
  {
    id: '2',
    title: 'Library Closed for Maintenance',
    description: 'The library will remain closed on February 10, 2026 for annual maintenance. Please plan your visits accordingly.',
    category: 'general',
    date: '2026-02-06',
    postedBy: 'Library',
    priority: 'medium',
  },
  {
    id: '3',
    title: 'Technical Fest Registration Open',
    description: 'Register for the annual technical fest "TechNova 2026" before February 15. Exciting prizes and competitions await!',
    category: 'event',
    date: '2026-02-07',
    postedBy: 'Student Council',
    priority: 'medium',
  },
  {
    id: '4',
    title: 'Fee Payment Deadline Extended',
    description: 'The deadline for semester fee payment has been extended to February 20, 2026. Late fee will be applicable after this date.',
    category: 'general',
    date: '2026-02-08',
    postedBy: 'Accounts Department',
    priority: 'high',
  },
];
