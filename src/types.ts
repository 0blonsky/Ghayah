export type Language = 'ar' | 'en';

export type SlideId =
  | 'home'
  | 'about'
  | 'quiz'
  | 'reading'
  | 'drawing'
  | 'timer-setup'
  | 'pomodoro'
  | 'breathing'
  | 'relax-1'
  | 'relax-2'
  | 'relax-3'
  | 'educate'
  | 'tracking'
  | 'domibot'
  | 'contact';

export interface QuizAnswers {
  focusControl: boolean | null;
  dailyTaskDifficulty: boolean | null;
}

export interface DailyEntry {
  dateKey: string;
  quiz: QuizAnswers;
  readBook: boolean | null;
  drewPicture: boolean | null;
  socialHours: number | null;
  focusSessions: number;
  focusMinutes: number;
  breathingCycles: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  source?: 'gemini' | 'offline';
  timestamp: string;
}

export interface AudioMixState {
  rain: number;
  wind: number;
  stream: number;
  whiteNoise: number;
  music: number;
  musicPlaying: boolean;
}

export interface AppStorageState {
  language: Language;
  selectedDuration: 25 | 35 | 45;
  entries: Record<string, DailyEntry>;
  chatHistory: ChatMessage[];
}
