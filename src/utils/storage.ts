import { AppStorageState, DailyEntry } from '../types';
import { createEmptyEntry, getDateKey } from './wellness';

const STORAGE_KEY = 'ghaia_domino_effect_v1';

export function loadAppState(): AppStorageState {
  const defaultState: AppStorageState = {
    language: 'ar',
    selectedDuration: 25,
    entries: {},
    chatHistory: [],
  };

  if (typeof window === 'undefined') {
    return defaultState;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<AppStorageState>;
    return {
      language: parsed.language === 'en' ? 'en' : 'ar',
      selectedDuration:
        parsed.selectedDuration === 35 || parsed.selectedDuration === 45 ? parsed.selectedDuration : 25,
      entries: parsed.entries && typeof parsed.entries === 'object' ? parsed.entries : {},
      chatHistory: Array.isArray(parsed.chatHistory) ? parsed.chatHistory.slice(-40) : [],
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
    // Ignore storage quota or private mode failures cleanly
  }
}

export function clearAppState(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function getOrCreateTodayEntry(entries: Record<string, DailyEntry>): DailyEntry {
  const todayKey = getDateKey();
  return entries[todayKey] ? { ...entries[todayKey] } : createEmptyEntry(todayKey);
}
