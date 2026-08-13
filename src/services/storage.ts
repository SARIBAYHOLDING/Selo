import type { TestResult, StudySession, StudyGoal, NoteItem, StudentProfile, CoachNote } from '../types';

const STORAGE_KEYS = {
  TESTS: 'selo_tests_v1',
  SESSIONS: 'selo_sessions_v1',
  GOALS: 'selo_goals_v1',
  NOTES: 'selo_notes_v1',
  PROFILE: 'selo_profile_v1',
  COACH_NOTES: 'selo_coach_notes_v1',
};

// Initial Seed Data for SELO
export const DEFAULT_PROFILE: StudentProfile = {
  name: 'SELO',
  targetExam: 'YKS 2027 / Alan Yeterlilik & Temel Yeterlilik',
  examDate: '2027-06-20',
  dailyQuestionTarget: 250,
  dailyStudyMinutesTarget: 360, // 6 Hours
};

export const INITIAL_TESTS: TestResult[] = [
  {
    id: 'test-1',
    date: '2026-08-10',
    subject: 'Matematik',
    topic: 'Türev ve Uygulamaları',
    totalQuestions: 40,
    correct: 34,
    wrong: 4,
    empty: 2,
    net: 33.0,
    difficulty: 'Zor',
    durationMinutes: 50,
    notes: 'Grafik teğet sorularında zaman kaybettim, teğet eğimi tekrar edilmeli.',
    createdAt: Date.now() - 345600000,
  },
  {
    id: 'test-2',
    date: '2026-08-11',
    subject: 'Fizik',
    topic: 'Elektrik ve Manyetizma',
    totalQuestions: 30,
    correct: 25,
    wrong: 4,
    empty: 1,
    net: 24.0,
    difficulty: 'Orta',
    durationMinutes: 40,
    notes: 'Sağ el kuralı ve İndüksiyon emk formüllerinde mantık oturdu.',
    createdAt: Date.now() - 259200000,
  },
  {
    id: 'test-3',
    date: '2026-08-12',
    subject: 'Türkçe',
    topic: 'Paragrafta Anlam ve Ana Düşünce',
    totalQuestions: 40,
    correct: 37,
    wrong: 3,
    empty: 0,
    net: 36.25,
    difficulty: 'Orta',
    durationMinutes: 35,
    notes: 'Harika hız! Süre kontrolü çok başarılıydı.',
    createdAt: Date.now() - 172800000,
  },
  {
    id: 'test-4',
    date: '2026-08-13',
    subject: 'Kimya',
    topic: 'Organik Kimya - Alkenler',
    totalQuestions: 25,
    correct: 22,
    wrong: 2,
    empty: 1,
    net: 21.5,
    difficulty: 'Zor',
    durationMinutes: 30,
    notes: 'Markovnikov kuralı uygulamaları başarılı.',
    createdAt: Date.now() - 86400000,
  },
  {
    id: 'test-5',
    date: '2026-08-14',
    subject: 'Biyoloji',
    topic: 'Gentrani ve Hücresel Solunum',
    totalQuestions: 30,
    correct: 27,
    wrong: 3,
    empty: 0,
    net: 26.25,
    difficulty: 'Kolay',
    durationMinutes: 28,
    notes: 'ATP hesabı ve ETS evresi fulle yakın.',
    createdAt: Date.now(),
  },
  {
    id: 'test-6',
    date: '2026-08-08',
    subject: 'Geometri',
    topic: 'Üçgende Alan & Benzerlik',
    totalQuestions: 20,
    correct: 16,
    wrong: 3,
    empty: 1,
    net: 15.25,
    difficulty: 'Zor',
    durationMinutes: 35,
    notes: 'Muhteşem üçlü ve ek çizim teknikleri geliştirilmeli.',
    createdAt: Date.now() - 518400000,
  },
  {
    id: 'test-7',
    date: '2026-08-09',
    subject: 'Tarih',
    topic: 'Osmanlı Yükselme Dönemi',
    totalQuestions: 20,
    correct: 19,
    wrong: 1,
    empty: 0,
    net: 18.75,
    difficulty: 'Kolay',
    durationMinutes: 15,
    notes: 'Tarih kavram haritası işe yaradı.',
    createdAt: Date.now() - 432000000,
  }
];

export const INITIAL_SESSIONS: StudySession[] = [
  { id: 's-1', date: '2026-08-12', subject: 'Matematik', topic: 'İntregral', durationSeconds: 5400, completedAt: Date.now() - 172800000 },
  { id: 's-2', date: '2026-08-13', subject: 'Fizik', topic: 'Optik', durationSeconds: 3600, completedAt: Date.now() - 86400000 },
  { id: 's-3', date: '2026-08-14', subject: 'Türkçe', topic: 'Paragraf Çözümü', durationSeconds: 2700, completedAt: Date.now() }
];

export const INITIAL_GOALS: StudyGoal[] = [
  { id: 'g-1', date: '2026-08-14', title: 'Matematik Türev 2 Test Çöz', subject: 'Matematik', targetQuestions: 50, completed: true, priority: 'Yüksek' },
  { id: 'g-2', date: '2026-08-14', title: 'Fizik Modern Fizik Özet Okuması', subject: 'Fizik', targetMinutes: 45, completed: true, priority: 'Orta' },
  { id: 'g-3', date: '2026-08-14', title: 'Paragraf 40 Soru Rutini', subject: 'Paragraf', targetQuestions: 40, completed: false, priority: 'Yüksek' },
  { id: 'g-4', date: '2026-08-15', title: 'Kimya Elektrokimya Genel Tekrar', subject: 'Kimya', targetMinutes: 60, completed: false, priority: 'Orta' },
  { id: 'g-5', date: '2026-08-15', title: 'Biyoloji Bitki Fizyolojisi Soru Bankası', subject: 'Biyoloji', targetQuestions: 60, completed: false, priority: 'Düşük' },
];

export const INITIAL_NOTES: NoteItem[] = [
  {
    id: 'n-1',
    title: 'Türev Kritik Noktalar & Formüller',
    subject: 'Matematik',
    tags: ['AYT', 'Türev', 'Formül', 'Önemli'],
    date: '2026-08-12',
    isPinned: true,
    updatedAt: Date.now() - 172800000,
    content: `# Türev Formülleri ve Hızlı Kurallar\n\n1. **Çarpımın Türevi:** $(f \\cdot g)' = f'g + fg'$\n2. **Bölümün Türevi:** $(f/g)' = (f'g - fg') / g^2$\n3. **Zincir Kuralı:** $(f(g(x)))' = f'(g(x)) \\cdot g'(x)$\n\n> **Püf Nokta:** Ekstremum noktalarında türev 0'dır fakat her türevin 0 olduğu nokta ekstremum olmak zorunda değildir (Tabela değişimi kontrol et!).`
  },
  {
    id: 'n-2',
    title: 'Fizik - Elektromanyetik İndüksiyon Notları',
    subject: 'Fizik',
    tags: ['AYT', 'Fizik', 'İndüksiyon', 'Lenz Kuralı'],
    date: '2026-08-13',
    isPinned: false,
    updatedAt: Date.now() - 86400000,
    content: `## Lenz Kuralı Mantığı\n- İndüksiyon akımı, kendisini oluşturan akı değişimine **karşı koyacak** yöndedir.\n- Akı artıyorsa ters yönde B alanı, akı azaliyorsa aynı yönde B alanı üretilir.\n- $\\Phi = B \\cdot A \\cdot \\cos(\\theta)$\n- $\\varepsilon = -N \\frac{\\Delta \\Phi}{\\Delta t}$`
  },
  {
    id: 'n-3',
    title: 'Organik Kimya - İzomerlik Kuralları',
    subject: 'Kimya',
    tags: ['Kimya', 'Organik', 'İzomerlik'],
    date: '2026-08-14',
    isPinned: false,
    updatedAt: Date.now(),
    content: `### Yapı İzomerliği Türleri\n- **Zincir-Halka İzomerliği:** Alkenler ve Sikloalkanlar (Kapalı formülleri aynı: $C_nH_{2n}$)\n- **Konum İzomerliği:** Çift bağ veya fonksiyonel grubun yeri değişir.\n- **Fonksiyonel Grup İzomerliği:** Alkoller - Eterler, Aldehitler - Ketonlar.`
  }
];

export const INITIAL_COACH_NOTES: CoachNote[] = [
  {
    date: '2026-08-14',
    author: 'Sarıbay Koçluk Ekibi',
    title: 'Haftalık Gelişim Analizi & Performans Tebriği',
    content: 'SELO, son 7 gündeki net ortalaman 27.5 seviyesinde ve soru çözüm istikrarın son derece yüksek (%85.4 başarı oranı). Matematik ve Türkçe tarafındaki tempon harika. Fizik dersinde Elektrik konusundaki yanlış analizlerini haftalık tekrara eklemeni öneriyoruz.',
    recommendationType: 'Tebrik'
  }
];

export const storage = {
  getProfile: (): StudentProfile => {
    const data = localStorage.getItem(STORAGE_KEYS.PROFILE);
    return data ? JSON.parse(data) : DEFAULT_PROFILE;
  },
  saveProfile: (profile: StudentProfile): void => {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  },

  getTests: (): TestResult[] => {
    const data = localStorage.getItem(STORAGE_KEYS.TESTS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.TESTS, JSON.stringify(INITIAL_TESTS));
      return INITIAL_TESTS;
    }
    return JSON.parse(data);
  },
  saveTests: (tests: TestResult[]): void => {
    localStorage.setItem(STORAGE_KEYS.TESTS, JSON.stringify(tests));
  },
  addTest: (test: TestResult): TestResult[] => {
    const current = storage.getTests();
    const updated = [test, ...current];
    storage.saveTests(updated);
    return updated;
  },
  deleteTest: (id: string): TestResult[] => {
    const current = storage.getTests();
    const updated = current.filter(t => t.id !== id);
    storage.saveTests(updated);
    return updated;
  },

  getSessions: (): StudySession[] => {
    const data = localStorage.getItem(STORAGE_KEYS.SESSIONS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(INITIAL_SESSIONS));
      return INITIAL_SESSIONS;
    }
    return JSON.parse(data);
  },
  saveSessions: (sessions: StudySession[]): void => {
    localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
  },
  addSession: (session: StudySession): StudySession[] => {
    const current = storage.getSessions();
    const updated = [session, ...current];
    storage.saveSessions(updated);
    return updated;
  },

  getGoals: (): StudyGoal[] => {
    const data = localStorage.getItem(STORAGE_KEYS.GOALS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(INITIAL_GOALS));
      return INITIAL_GOALS;
    }
    return JSON.parse(data);
  },
  saveGoals: (goals: StudyGoal[]): void => {
    localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals));
  },
  toggleGoal: (id: string): StudyGoal[] => {
    const current = storage.getGoals();
    const updated = current.map(g => g.id === id ? { ...g, completed: !g.completed } : g);
    storage.saveGoals(updated);
    return updated;
  },

  getNotes: (): NoteItem[] => {
    const data = localStorage.getItem(STORAGE_KEYS.NOTES);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(INITIAL_NOTES));
      return INITIAL_NOTES;
    }
    return JSON.parse(data);
  },
  saveNotes: (notes: NoteItem[]): void => {
    localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
  },

  getCoachNotes: (): CoachNote[] => {
    const data = localStorage.getItem(STORAGE_KEYS.COACH_NOTES);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.COACH_NOTES, JSON.stringify(INITIAL_COACH_NOTES));
      return INITIAL_COACH_NOTES;
    }
    return JSON.parse(data);
  },

  exportDataJson: (): string => {
    const data = {
      profile: storage.getProfile(),
      tests: storage.getTests(),
      sessions: storage.getSessions(),
      goals: storage.getGoals(),
      notes: storage.getNotes(),
      exportedAt: new Date().toISOString(),
    };
    return JSON.stringify(data, null, 2);
  },

  importDataJson: (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.profile) storage.saveProfile(parsed.profile);
      if (parsed.tests) storage.saveTests(parsed.tests);
      if (parsed.sessions) storage.saveSessions(parsed.sessions);
      if (parsed.goals) storage.saveGoals(parsed.goals);
      if (parsed.notes) storage.saveNotes(parsed.notes);
      return true;
    } catch {
      return false;
    }
  },

  resetToDefault: (): void => {
    localStorage.removeItem(STORAGE_KEYS.TESTS);
    localStorage.removeItem(STORAGE_KEYS.SESSIONS);
    localStorage.removeItem(STORAGE_KEYS.GOALS);
    localStorage.removeItem(STORAGE_KEYS.NOTES);
    localStorage.removeItem(STORAGE_KEYS.PROFILE);
    localStorage.removeItem(STORAGE_KEYS.COACH_NOTES);
  }
};
