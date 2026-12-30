export type Language = 'ar' | 'en';

export type PageId =
  | 'home'
  | 'about'
  | 'features'
  | 'quiz'
  | 'habits'
  | 'timer'
  | 'breathing'
  | 'relax'
  | 'journal'
  | 'notes'
  | 'sports'
  | 'educate'
  | 'tracking';

export type RelaxSceneId =
  | 'relax-1'
  | 'relax-2'
  | 'relax-3'
  | 'relax-4'
  | 'relax-5'
  | 'relax-6'
  | 'relax-7';

export type QuizAnswerValue = 'yes' | 'sometimes' | 'no';

export type PersonalityCode =
  | 'INTJ'
  | 'INTP'
  | 'ENTJ'
  | 'ENTP'
  | 'INFJ'
  | 'INFP'
  | 'ENFJ'
  | 'ENFP'
  | 'ISTJ'
  | 'ISFJ'
  | 'ESTJ'
  | 'ESFJ'
  | 'ISTP'
  | 'ISFP'
  | 'ESTP'
  | 'ESFP';

export type SportKey =
  | 'walking'
  | 'running'
  | 'football'
  | 'gym'
  | 'swimming'
  | 'cycling'
  | 'stretching'
  | 'homeWorkout';

export type HobbyKey =
  | 'reading'
  | 'drawing'
  | 'journaling'
  | 'music'
  | 'photography'
  | 'cooking'
  | 'crafts'
  | 'gamingBalance';

export type HabitKey =
  | 'readBook'
  | 'drewPicture'
  | 'drankWater'
  | 'walkedStretch'
  | 'screenBreak'
  | 'gratitudeNote'
  | 'sleepOnTime'
  | 'tidyDesk';

export type MoodKey = 'calm' | 'happy' | 'tired' | 'stressed' | 'anxious';

export type BreathingPatternId = 'calm-446' | 'box-4444' | 'sleep-478';

export type TimerTechnique = 'pomodoro' | 'deep-52' | 'ultradian-90' | 'stopwatch';

export type TimerMode = 'focus' | 'short-break' | 'long-break';

export interface FocusTask {
  id: string;
  text: string;
  done: boolean;
}

export interface CustomHabit {
  id: string;
  title: string;
}

export interface JournalEntry {
  id: string;
  dateKey: string;
  title: string;
  body: string;
  mood: MoodKey | null;
  photos: string[]; // resized JPEG data URLs safe for localStorage
  createdAt: string;
}

export type NoteTint = 'lavender' | 'teal' | 'sage' | 'sand';

export interface CalmNote {
  id: string;
  title: string;
  body: string;
  tint: NoteTint;
  pinned: boolean;
  updatedAt: string;
}

export interface SportSession {
  id: string;
  dateKey: string;
  activity: SportKey;
  minutes: number;
  note: string;
}

export interface DailyEntry {
  dateKey: string;
  quizAnswers: Record<string, QuizAnswerValue>;
  habits: Partial<Record<HabitKey, boolean>>;
  customHabitsDone: Record<string, boolean>;
  hobbiesDone: Partial<Record<HobbyKey, boolean>>;
  mood: MoodKey | null;
  journalNote: string;
  socialHours: number | null;
  focusSessions: number;
  focusMinutes: number;
  breathingCycles: number;
  sportMinutes: number;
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
  selectedDuration: number;
  timerTechnique: TimerTechnique;
  socialGoalHours: number;
  relaxScene: RelaxSceneId;
  personalityType: PersonalityCode | null;
  selectedSports: SportKey[];
  selectedHobbies: HobbyKey[];
  tasks: FocusTask[];
  customHabits: CustomHabit[];
  journalEntries: JournalEntry[];
  notes: CalmNote[];
  sportSessions: SportSession[];
  readArticles: string[];
  bookmarkedArticles: string[];
  entries: Record<string, DailyEntry>;
}
