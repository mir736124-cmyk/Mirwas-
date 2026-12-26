export type Language = 'en' | 'ur' | 'ps';

export type ViewId =
  | 'home'
  | 'about'
  | 'courses'
  | 'admission'
  | 'onlineClass'
  | 'fees'
  | 'attendance'
  | 'students'
  | 'studentSearch'
  | 'teachers'
  | 'projects'
  | 'certificates'
  | 'gallery'
  | 'timetable'
  | 'results'
  | 'library'
  | 'events'
  | 'news'
  | 'aiAssistant'
  | 'adminLogin'
  | 'adminDashboard'
  | 'contact'
  | 'notifications'
  | 'settings';

export type AttendanceStatus = 'Present' | 'Absent' | 'Leave';

export interface Course {
  id: string;
  name: string;
  shortName: string;
  duration: '1-Year' | '2-Year' | '6-Month' | '3-Month';
  fee: number;
  icon: string;
  gradient: string;
  description: string;
  image?: string;
}

export interface Student {
  id: string;
  rollNo: string;
  name: string;
  fatherName: string;
  fatherWhatsapp: string;
  studentPhone: string;
  courseId: string;
  courseName: string;
  classTime: string;
  admissionDate: string;
  photo?: string;
  status: 'Active' | 'Completed' | 'New Admission';
  totalFee: number;
}

export interface FeePayment {
  id: string;
  studentId: string;
  month: string;
  amount: number;
  date: string;
  status: 'Paid' | 'Unpaid';
  note?: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  experience: string;
  phone?: string;
  photo?: string;
}

export interface StudentProject {
  id: string;
  studentName: string;
  projectName: string;
  courseName: string;
  date: string;
  praise: string;
  image?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  date: string;
  image: string;
}

export interface TimetableSlot {
  id: string;
  day: string;
  time: string;
  courseName: string;
  teacherName: string;
  room: string;
}

export interface ExamResult {
  id: string;
  studentId: string;
  studentName: string;
  rollNo: string;
  courseName: string;
  examTitle: string;
  totalMarks: number;
  obtainedMarks: number;
  date: string;
}

export interface LibraryBook {
  id: string;
  title: string;
  author: string;
  category: string;
  link?: string;
}

export interface AcademyEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  summary: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  time: string;
  type: 'admission' | 'fee' | 'attendance' | 'exam' | 'online' | 'info';
  read: boolean;
}

export interface AdminUser {
  id: string;
  name: string;
  role: string;
  email: string;
}

export interface SocialLinks {
  facebook: string;
  tiktok: string;
  instagram: string;
  youtube: string;
}

export interface AcademySettings {
  centerName: string;
  tagline: string;
  address: string;
  cityShort: string;
  whatsappNumber: string;
  whatsappGroupLink: string;
  websiteUrl: string;
  onlineClassLink: string;
  onlineClassTime: string;
  onlineClassPlatform: 'Google Meet' | 'Zoom' | 'WhatsApp Call';
  onlineClassTopic: string;
  logo: string;
  heroImage: string;
  centerPhoto: string;
  center3DPhoto: string;
  socialLinks: SocialLinks;
}

export interface AppData {
  settings: AcademySettings;
  admins: AdminUser[];
  courses: Course[];
  students: Student[];
  feePayments: FeePayment[];
  attendance: AttendanceRecord[];
  teachers: Teacher[];
  projects: StudentProject[];
  gallery: GalleryItem[];
  timetable: TimetableSlot[];
  results: ExamResult[];
  library: LibraryBook[];
  events: AcademyEvent[];
  news: NewsItem[];
  notifications: NotificationItem[];
}
