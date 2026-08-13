export type SubjectName = 
  | 'Matematik'
  | 'Geometri'
  | 'Fizik'
  | 'Kimya'
  | 'Biyoloji'
  | 'Türkçe'
  | 'Paragraf'
  | 'Tarih'
  | 'Coğrafya'
  | 'Felsefe'
  | 'Din Kültürü'
  | 'İngilizce';

export interface TestResult {
  id: string;
  date: string; // YYYY-MM-DD
  subject: SubjectName;
  topic: string;
  totalQuestions: number;
  correct: number;
  wrong: number;
  empty: number;
  net: number; // Correct - (Wrong / 4)
  difficulty: 'Kolay' | 'Orta' | 'Zor';
  durationMinutes: number;
  notes?: string;
  createdAt: number;
}

export interface StudySession {
  id: string;
  date: string; // YYYY-MM-DD
  subject: SubjectName;
  topic?: string;
  durationSeconds: number;
  completedAt: number;
}

export interface StudyGoal {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  subject?: SubjectName;
  targetQuestions?: number;
  targetMinutes?: number;
  completed: boolean;
  priority: 'Düşük' | 'Orta' | 'Yüksek';
}

export interface NoteItem {
  id: string;
  title: string;
  content: string;
  subject: SubjectName;
  tags: string[];
  date: string;
  updatedAt: number;
  isPinned?: boolean;
}

export interface ExamTarget {
  name: string;
  date: string; // YYYY-MM-DD
  description?: string;
}

export interface StudentProfile {
  name: string;
  targetExam: string;
  examDate: string;
  dailyQuestionTarget: number;
  dailyStudyMinutesTarget: number;
}

export interface CoachNote {
  date: string;
  author: string;
  title: string;
  content: string;
  recommendationType: 'Tebrik' | 'Odaklanma' | 'Strateji' | 'Genel';
}

export interface SystemStats {
  totalQuestions: number;
  totalCorrect: number;
  totalWrong: number;
  totalEmpty: number;
  avgNet: number;
  totalStudyMinutes: number;
  completedGoalsCount: number;
  totalGoalsCount: number;
}
