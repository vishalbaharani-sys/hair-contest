
export enum UserRole {
  ADMIN = 'ADMIN',
  JUDGE = 'JUDGE',
  PARTICIPANT = 'PARTICIPANT'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  isOpen: boolean;
}

export interface Submission {
  id: string;
  userId: string;
  participantName: string;
  categoryId: string;
  title: string;
  images: string[];
  submittedAt: string;
}

export interface AppState {
  currentUser: User | null;
  categories: Category[];
  submissions: Submission[];
}
