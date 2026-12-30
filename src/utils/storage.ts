import { AppStorageState, DailyEntry, RelaxSceneId, TimerTechnique } from '../types';
import { createEmptyEntry, getDateKey } from './wellness';

const STORAGE_KEY = 'ghayah_domino_effect_v3';
const LEGACY_KEYS = ['ghayah_domino_effect_v2', 'ghaia_domino_effect_v1'];

const VALID_SCENES: RelaxSceneId[] = [
  'relax-1',
  'relax-2',
  'relax-3',
  'relax-4',
  'relax-5',
  'relax-6',
  'relax-7',
];

const VALID_TECHNIQUES: TimerTechnique[] = [
  'pomodoro',
  'deep-52',
  'ultradian-90',
  'stopwatch',
];

function migrateEntry(raw: Record<string, unknown>, dateKey: string): DailyEntry {
  const base = createEmptyEntry(dateKey);

  const quizAnswers: DailyEntry['quizAnswers'] =
    raw.quizAnswers && typeof raw.quizAnswers === 'object'
      ? { ...(raw.quizAnswers as DailyEntry['quizAnswers']) }
      : {};

  const habits: DailyEntry['habits'] =
    raw.habits && typeof raw.habits === 'object'
      ? { ...(raw.habits as DailyEntry['habits']) }
      : {};

  const customHabitsDone: DailyEntry['customHabitsDone'] =
    raw.customHabitsDone && typeof raw.customHabitsDone === 'object'
      ? { ...(raw.customHabitsDone as DailyEntry['customHabitsDone']) }
      : {};

  const hobbiesDone: DailyEntry['hobbiesDone'] =
    raw.hobbiesDone && typeof raw.hobbiesDone === 'object'
      ? { ...(raw.hobbiesDone as DailyEntry['hobbiesDone']) }
      : {};

  return {
    ...base,
    quizAnswers,
    habits,
    customHabitsDone,
    hobbiesDone,
    mood: typeof raw.mood === 'string' ? (raw.mood as DailyEntry['mood']) : null,
    journalNote: typeof raw.journalNote === 'string' ? raw.journalNote : '',
    socialHours: typeof raw.socialHours === 'number' ? raw.socialHours : null,
    focusSessions: typeof raw.focusSessions === 'number' ? raw.focusSessions : 0,
    focusMinutes: typeof raw.focusMinutes === 'number' ? raw.focusMinutes : 0,
    breathingCycles: typeof raw.breathingCycles === 'number' ? raw.breathingCycles : 0,
    sportMinutes: typeof raw.sportMinutes === 'number' ? raw.sportMinutes : 0,
  };
}

export function loadAppState(): AppStorageState {
  const defaultState: AppStorageState = {
    language: 'ar',
    selectedDuration: 25,
    timerTechnique: 'pomodoro',
    socialGoalHours: 2,
    relaxScene: 'relax-4',
    personalityType: null,
    selectedSports: [],
    selectedHobbies: [],
    tasks: [],
    customHabits: [],
    journalEntries: [],
    notes: [],
    sportSessions: [],
    readArticles: [],
    bookmarkedArticles: [],
    entries: {},
  };

  if (typeof window === 'undefined') {
    return defaultState;
  }

  try {
    let raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      for (const legacy of LEGACY_KEYS) {
        const hit = window.localStorage.getItem(legacy);
        if (hit) {
          raw = hit;
          break;
        }
      }
    }
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Record<string, unknown>;

    const migratedEntries: Record<string, DailyEntry> = {};
    if (parsed.entries && typeof parsed.entries === 'object') {
      for (const [k, val] of Object.entries(parsed.entries as Record<string, unknown>)) {
        if (val && typeof val === 'object') {
          migratedEntries[k] = migrateEntry(val as Record<string, unknown>, k);
        }
      }
    }

    const duration = Number(parsed.selectedDuration);
    const validDuration = duration >= 5 && duration <= 120 ? duration : 25;
    const goal = Number(parsed.socialGoalHours);
    const validGoal = goal >= 1 && goal <= 5 ? goal : 2;
    const relaxScene = VALID_SCENES.includes(parsed.relaxScene as RelaxSceneId)
      ? (parsed.relaxScene as RelaxSceneId)
      : 'relax-4';
    const timerTechnique = VALID_TECHNIQUES.includes(parsed.timerTechnique as TimerTechnique)
      ? (parsed.timerTechnique as TimerTechnique)
      : 'pomodoro';

    return {
      language: parsed.language === 'en' ? 'en' : 'ar',
      selectedDuration: validDuration,
      timerTechnique,
      socialGoalHours: validGoal,
      relaxScene,
      personalityType:
        typeof parsed.personalityType === 'string'
          ? (parsed.personalityType as AppStorageState['personalityType'])
          : null,
      selectedSports: Array.isArray(parsed.selectedSports)
        ? (parsed.selectedSports as AppStorageState['selectedSports'])
        : [],
      selectedHobbies: Array.isArray(parsed.selectedHobbies)
        ? (parsed.selectedHobbies as AppStorageState['selectedHobbies'])
        : [],
      tasks: Array.isArray(parsed.tasks) ? (parsed.tasks as AppStorageState['tasks']).slice(0, 30) : [],
      customHabits: Array.isArray(parsed.customHabits)
        ? (parsed.customHabits as AppStorageState['customHabits']).slice(0, 20)
        : [],
      journalEntries: Array.isArray(parsed.journalEntries)
        ? (parsed.journalEntries as AppStorageState['journalEntries']).slice(0, 50)
        : [],
      notes: Array.isArray(parsed.notes)
        ? (parsed.notes as AppStorageState['notes']).slice(0, 60)
        : [],
      sportSessions: Array.isArray(parsed.sportSessions)
        ? (parsed.sportSessions as AppStorageState['sportSessions']).slice(0, 100)
        : [],
      readArticles: Array.isArray(parsed.readArticles)
        ? (parsed.readArticles as string[])
        : [],
      bookmarkedArticles: Array.isArray(parsed.bookmarkedArticles)
        ? (parsed.bookmarkedArticles as string[])
        : [],
      entries: migratedEntries,
    };
  } catch {
    return defaultState;
  }
}

export function saveAppState(state: AppStorageState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private mode failures
  }
}

export function clearAppState(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    for (const legacy of LEGACY_KEYS) {
      window.localStorage.removeItem(legacy);
    }
  } catch {
    // Ignore
  }
}

export function getOrCreateTodayEntry(entries: Record<string, DailyEntry>): DailyEntry {
  const todayKey = getDateKey();
  return entries[todayKey]
    ? {
        ...entries[todayKey],
        quizAnswers: { ...entries[todayKey].quizAnswers },
        habits: { ...entries[todayKey].habits },
        customHabitsDone: { ...entries[todayKey].customHabitsDone },
        hobbiesDone: { ...entries[todayKey].hobbiesDone },
      }
    : createEmptyEntry(todayKey);
}
