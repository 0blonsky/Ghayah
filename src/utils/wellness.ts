import {
  BreathingPatternId,
  DailyEntry,
  HabitKey,
  HobbyKey,
  Language,
  MoodKey,
  PageId,
  PersonalityCode,
  QuizAnswerValue,
  SportKey,
  TimerTechnique,
} from '../types';

export const QUIZ_SCORING_CONFIG: Array<{
  id: string;
  positiveWhen: 'yes' | 'no';
  recommendedTool: PageId;
}> = [
  { id: 'focusControl', positiveWhen: 'yes', recommendedTool: 'timer' },
  { id: 'dailyTasks', positiveWhen: 'no', recommendedTool: 'notes' },
  { id: 'screenUrge', positiveWhen: 'no', recommendedTool: 'tracking' },
  { id: 'sleepQuality', positiveWhen: 'yes', recommendedTool: 'breathing' },
  { id: 'studyStress', positiveWhen: 'no', recommendedTool: 'relax' },
  { id: 'restBreaks', positiveWhen: 'yes', recommendedTool: 'relax' },
  { id: 'energyLevels', positiveWhen: 'yes', recommendedTool: 'sports' },
  { id: 'mentalClutter', positiveWhen: 'no', recommendedTool: 'journal' },
  { id: 'planAhead', positiveWhen: 'yes', recommendedTool: 'habits' },
  { id: 'learningCuriosity', positiveWhen: 'yes', recommendedTool: 'educate' },
];

export const ALL_HABIT_KEYS: HabitKey[] = [
  'readBook',
  'drewPicture',
  'drankWater',
  'walkedStretch',
  'screenBreak',
  'gratitudeNote',
  'sleepOnTime',
  'tidyDesk',
];

export const TIMER_TECHNIQUES: Record<
  TimerTechnique,
  { focusMinutes: number; shortBreakMinutes: number; longBreakMinutes: number; isStopwatch?: boolean }
> = {
  pomodoro: { focusMinutes: 25, shortBreakMinutes: 5, longBreakMinutes: 15 },
  'deep-52': { focusMinutes: 52, shortBreakMinutes: 17, longBreakMinutes: 25 },
  'ultradian-90': { focusMinutes: 90, shortBreakMinutes: 20, longBreakMinutes: 30 },
  stopwatch: { focusMinutes: 0, shortBreakMinutes: 5, longBreakMinutes: 15, isStopwatch: true },
};

export interface BreathingPatternConfig {
  id: BreathingPatternId;
  inhale: number;
  holdIn: number;
  exhale: number;
  holdOut: number;
}

export const BREATHING_PATTERNS: Record<BreathingPatternId, BreathingPatternConfig> = {
  'calm-446': { id: 'calm-446', inhale: 4, holdIn: 4, exhale: 6, holdOut: 0 },
  'box-4444': { id: 'box-4444', inhale: 4, holdIn: 4, exhale: 4, holdOut: 4 },
  'sleep-478': { id: 'sleep-478', inhale: 4, holdIn: 7, exhale: 8, holdOut: 0 },
};

export function getDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function createEmptyEntry(dateKey: string): DailyEntry {
  return {
    dateKey,
    quizAnswers: {},
    habits: {},
    customHabitsDone: {},
    hobbiesDone: {},
    mood: null,
    journalNote: '',
    socialHours: null,
    focusSessions: 0,
    focusMinutes: 0,
    breathingCycles: 0,
    sportMinutes: 0,
  };
}

export function formatCountdown(totalSeconds: number): {
  minutes: string;
  seconds: string;
  display: string;
} {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  const minutes = String(m).padStart(2, '0');
  const seconds = String(s).padStart(2, '0');
  return { minutes, seconds, display: `${minutes}:${seconds}` };
}

export interface QuizSummaryResult {
  answeredCount: number;
  totalQuestions: number;
  scorePercent: number;
  level: 'balanced' | 'building' | 'overloaded' | null;
  recommendedPages: PageId[];
}

export function evaluateQuiz(
  answers: Record<string, QuizAnswerValue>,
  options?: {
    selectedSports?: SportKey[];
    selectedHobbies?: HobbyKey[];
    personalityType?: PersonalityCode | null;
  }
): QuizSummaryResult {
  const totalQuestions = QUIZ_SCORING_CONFIG.length;
  let answeredCount = 0;
  let points = 0;
  const weakTools = new Set<PageId>();

  for (const q of QUIZ_SCORING_CONFIG) {
    const val = answers[q.id];
    if (!val) continue;
    answeredCount += 1;

    if (val === 'sometimes') {
      points += 1;
      weakTools.add(q.recommendedTool);
    } else if (val === q.positiveWhen) {
      points += 2;
    } else {
      weakTools.add(q.recommendedTool);
    }
  }

  // Add smart feature routing based on sports, hobbies, and personality type
  if (options?.selectedSports && options.selectedSports.length > 0) {
    weakTools.add('sports');
  }
  if (
    options?.selectedHobbies?.some((h) =>
      ['journaling', 'drawing', 'photography', 'reading'].includes(h)
    )
  ) {
    weakTools.add('journal');
  }
  if (options?.personalityType) {
    if (['INTJ', 'INTP', 'ENTJ', 'ENTP'].includes(options.personalityType)) {
      weakTools.add('timer');
      weakTools.add('educate');
    } else if (['INFJ', 'INFP', 'ENFJ', 'ENFP'].includes(options.personalityType)) {
      weakTools.add('journal');
      weakTools.add('relax');
    } else if (['ISTJ', 'ISFJ', 'ESTJ', 'ESFJ'].includes(options.personalityType)) {
      weakTools.add('habits');
      weakTools.add('tracking');
    } else {
      weakTools.add('sports');
      weakTools.add('notes');
    }
  }

  if (answeredCount === 0 && weakTools.size === 0) {
    return {
      answeredCount: 0,
      totalQuestions,
      scorePercent: 0,
      level: null,
      recommendedPages: [],
    };
  }

  const scorePercent =
    answeredCount > 0 ? Math.round((points / (answeredCount * 2)) * 100) : 70;
  const level =
    answeredCount === 0
      ? null
      : scorePercent >= 75
      ? 'balanced'
      : scorePercent >= 45
      ? 'building'
      : 'overloaded';

  const recommendedPages =
    weakTools.size > 0
      ? Array.from(weakTools).slice(0, 4)
      : (['timer', 'journal', 'relax', 'educate'] as PageId[]);

  return {
    answeredCount,
    totalQuestions,
    scorePercent,
    level,
    recommendedPages,
  };
}

export function countCompletedHabits(entry: DailyEntry): number {
  const builtInDone = ALL_HABIT_KEYS.filter((key) => entry.habits?.[key] === true).length;
  const customDone = Object.values(entry.customHabitsDone || {}).filter(Boolean).length;
  return builtInDone + customDone;
}

export function calculateHabitStreak(
  entries: Record<string, DailyEntry>,
  habit: HabitKey,
  todayKey: string = getDateKey()
): number {
  const baseDate = new Date(`${todayKey}T00:00:00`);
  let streak = 0;

  const startOffset = entries[todayKey]?.habits?.[habit] === true ? 0 : 1;
  for (let i = startOffset; i < 365; i += 1) {
    const checkDate = new Date(baseDate);
    checkDate.setDate(baseDate.getDate() - i);
    const key = getDateKey(checkDate);
    if (entries[key]?.habits?.[habit] === true) {
      streak += 1;
    } else {
      break;
    }
  }
  return streak;
}

export function calculateAverageSocialHours(entries: Record<string, DailyEntry>): number | null {
  const values = Object.values(entries)
    .map((entry) => entry.socialHours)
    .filter((v): v is number => typeof v === 'number' && v >= 0);

  if (values.length === 0) return null;
  const sum = values.reduce((acc, v) => acc + v, 0);
  return Math.round((sum / values.length) * 10) / 10;
}

export function calculateTotals(entries: Record<string, DailyEntry>): {
  totalSessions: number;
  totalMinutes: number;
  totalBreathingCycles: number;
  totalSportMinutes: number;
  totalHabitsChecked: number;
  topMood: MoodKey | null;
} {
  const moodCounts: Partial<Record<MoodKey, number>> = {};
  let totalSessions = 0;
  let totalMinutes = 0;
  let totalBreathingCycles = 0;
  let totalSportMinutes = 0;
  let totalHabitsChecked = 0;

  for (const entry of Object.values(entries)) {
    totalSessions += entry.focusSessions || 0;
    totalMinutes += entry.focusMinutes || 0;
    totalBreathingCycles += entry.breathingCycles || 0;
    totalSportMinutes += entry.sportMinutes || 0;
    totalHabitsChecked += countCompletedHabits(entry);
    if (entry.mood) {
      moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
    }
  }

  let topMood: MoodKey | null = null;
  let bestCount = 0;
  for (const [m, count] of Object.entries(moodCounts) as Array<[MoodKey, number]>) {
    if (count > bestCount) {
      bestCount = count;
      topMood = m;
    }
  }

  return {
    totalSessions,
    totalMinutes,
    totalBreathingCycles,
    totalSportMinutes,
    totalHabitsChecked,
    topMood,
  };
}

export interface WeeklyBarPoint {
  dateKey: string;
  shortLabel: string;
  socialHours: number | null;
  focusMinutes: number;
  sportMinutes: number;
}

export function buildWeeklyChartData(
  entries: Record<string, DailyEntry>,
  language: Language,
  todayKey: string = getDateKey()
): WeeklyBarPoint[] {
  const baseDate = new Date(`${todayKey}T00:00:00`);
  const dayNamesAr = ['أحد', 'إثن', 'ثلا', 'أرب', 'خمي', 'جمع', 'سبت'];
  const dayNamesEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const points: WeeklyBarPoint[] = [];

  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(baseDate);
    d.setDate(baseDate.getDate() - i);
    const key = getDateKey(d);
    const entry = entries[key];
    points.push({
      dateKey: key,
      shortLabel: (language === 'ar' ? dayNamesAr : dayNamesEn)[d.getDay()],
      socialHours: entry?.socialHours ?? null,
      focusMinutes: entry?.focusMinutes ?? 0,
      sportMinutes: entry?.sportMinutes ?? 0,
    });
  }
  return points;
}

export type BreathPhase = 'idle' | 'inhale' | 'hold' | 'exhale';

export function getBreathPhase(
  elapsedSeconds: number,
  patternId: BreathingPatternId = 'calm-446'
): {
  phase: BreathPhase;
  secondsInPhase: number;
  phaseDuration: number;
  cycleCount: number;
} {
  const cfg = BREATHING_PATTERNS[patternId];
  const totalDur = cfg.inhale + cfg.holdIn + cfg.exhale + cfg.holdOut;

  if (elapsedSeconds < 0) {
    return { phase: 'idle', secondsInPhase: 0, phaseDuration: cfg.inhale, cycleCount: 0 };
  }

  const cycleCount = Math.floor(elapsedSeconds / totalDur);
  const pos = elapsedSeconds % totalDur;

  if (pos < cfg.inhale) {
    return { phase: 'inhale', secondsInPhase: pos, phaseDuration: cfg.inhale, cycleCount };
  }
  if (pos < cfg.inhale + cfg.holdIn) {
    return {
      phase: 'hold',
      secondsInPhase: pos - cfg.inhale,
      phaseDuration: cfg.holdIn,
      cycleCount,
    };
  }
  if (pos < cfg.inhale + cfg.holdIn + cfg.exhale) {
    return {
      phase: 'exhale',
      secondsInPhase: pos - cfg.inhale - cfg.holdIn,
      phaseDuration: cfg.exhale,
      cycleCount,
    };
  }
  return {
    phase: 'hold',
    secondsInPhase: pos - cfg.inhale - cfg.holdIn - cfg.exhale,
    phaseDuration: cfg.holdOut,
    cycleCount,
  };
}

export function generateOfflineReply(message: string, language: Language): string {
  const lower = message.trim().toLowerCase();
  const mentionsStudy = /study|focus|task|مذاكرة|تركيز/.test(lower);
  if (language === 'ar') {
    return mentionsStudy
      ? 'جرب جلسة تركيز قصيرة من المؤقت مع تدوين مهمة واحدة فقط.'
      : 'خذ نفسا هادئا وجرب أداة مناسبة من قائمة المميزات.';
  }
  return mentionsStudy
    ? 'Try a short focus session in the Timer with one clear task.'
    : 'Take a slow breath and explore a calming tool from the Features menu.';
}
