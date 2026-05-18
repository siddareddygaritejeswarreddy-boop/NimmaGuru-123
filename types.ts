export type UserRole = 'teacher' | 'student';

export interface UserData {
  uid: string;
  email: string;
  name: string;
  role?: UserRole;
  profileSetup?: boolean;
  language: 'en' | 'kn';
}

export interface TeacherProfile {
  id?: string;
  userId: string;
  name: string;
  subject: string;
  experience: string;
  freeTime: string;
  location: string;
  description: string;
  photoUrl?: string;
  appreciationCount: number;
  createdAt: any;
}

export type PostType = 'problem' | 'solution' | 'assignment' | 'note' | 'announcement';

export interface Post {
  id?: string;
  teacherId: string;
  teacherName: string;
  title: string;
  description: string;
  type: PostType;
  subject: string;
  date: string;
  createdAt: any;
}

export interface Appreciation {
  id?: string;
  fromUserId: string;
  fromUserName: string;
  toTeacherId: string;
  message: string;
  createdAt: any;
}

export const SUBJECTS = [
  'Math',
  'Science',
  'English',
  'Computer',
  'Physics',
  'Chemistry'
];

export const POST_TYPES: PostType[] = [
  'problem',
  'solution',
  'assignment',
  'note',
  'announcement'
];
