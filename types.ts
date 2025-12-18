
export interface Lesson {
  id: string;
  title: string;
  content: string; // Markdown-like content
  pdfUrl?: string; // Optional URL for embedding PDF/Document
  imageUrl?: string; // Optional image for the lesson header
}

export interface Course {
  id: string;
  title: string;
  description: string;
  icon: string;
  lessons: Lesson[];
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export enum ViewState {
  HOME = 'HOME',
  COURSE = 'COURSE',
  CHAT = 'CHAT',
  QUIZ = 'QUIZ',
  REFERENCES = 'REFERENCES',
  MOLLUSKS = 'MOLLUSKS'
}
