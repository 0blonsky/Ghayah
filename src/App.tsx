import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AppStorageState,
  AudioMixState,
  BreathingPatternId,
  CalmNote,
  HabitKey,
  HobbyKey,
  JournalEntry,
  Language,
  MoodKey,
  NoteTint,
  PageId,
  PersonalityCode,
  QuizAnswerValue,
  RelaxSceneId,
  SportKey,
  SportSession,
  TimerMode,
  TimerTechnique,
} from './types';
import { CONTENT, FEATURE_PAGES, RELAX_IMAGES } from './i18n/content';
import {
  BREATHING_PATTERNS,
  TIMER_TECHNIQUES,
  createEmptyEntry,
  getDateKey,
} from './utils/wellness';
import {
  clearAppState,
  getOrCreateTodayEntry,
  loadAppState,
  saveAppState,
} from './utils/storage';
import { audioEngine } from './utils/audioEngine';
import { AppShell, BadgeStyle, NavTheme } from './components/AppShell';
import { FeaturesHub } from './components/FeaturesHub';
import {
  AboutSlide,
  HabitsSlide,
  HomeSlide,
  QuizSlide,
} from './components/slides/IntroAndCheckinSlides';
import {
  BreathingSlide,
  RelaxationSlide,
  TimerView,
} from './components/slides/FocusAndCalmSlides';
import {
  JournalSlide,
  NotesSlide,
  SportsSlide,
} from './components/slides/LifestyleSlides';
import {
  EducateSlide,
  TrackingSlide,
} from './components/slides/InsightsAndContactSlides';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'features',
  'quiz',
  'habits',
  'timer',
  'breathing',
  'relax',
  'journal',
  'notes',
  'sports',
  'educate',
  'tracking',
];

function getInitialPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const param = new URLSearchParams(window.location.search).get('page');
  if (param && VALID_PAGES.includes(param as PageId)) {
    return param as PageId;
  }
  return 'home';
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

const DEFAULT_AUDIO_MIX: AudioMixState = {
  rain: 0,
  wind: 0,
  stream: 0,
  whiteNoise: 0,
  music: 0.5,
  musicPlaying: false,
};

export default function App() {
  const [state, setState] = useState<AppStorageState>(() => loadAppState());
  const [page, setPage] = useState<PageId>(() => getInitialPage());

  // Timer state (supports Pomodoro, Deep 52/17, Ultradian 90/20, and Stopwatch Flow)
  const [timerTechnique, setTimerTechnique] = useState<TimerTechnique>(
    () => loadAppState().timerTechnique
  );
  const [timerMode, setTimerMode] = useState<TimerMode>('focus');
  const [timerDurationMinutes, setTimerDurationMinutes] = useState<number>(() => {
    const initial = loadAppState();
    if (initial.timerTechnique === 'stopwatch') return 25;
    return initial.selectedDuration || TIMER_TECHNIQUES[initial.timerTechnique].focusMinutes;
  });
  const [timerSeconds, setTimerSeconds] = useState<number>(() => {
    const initial = loadAppState();
    if (initial.timerTechnique === 'stopwatch') return 0;
    const mins = initial.selectedDuration || TIMER_TECHNIQUES[initial.timerTechnique].focusMinutes;
    return mins * 60;
  });
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerJustCompleted, setTimerJustCompleted] = useState(false);
  const [timerFloatingDismissed, setTimerFloatingDismissed] = useState(false);
  const [quickSound, setQuickSound] = useState<'off' | 'rain' | 'whiteNoise'>('off');

  // Breathing state
  const [breathPattern, setBreathPattern] = useState<BreathingPatternId>('calm-446');
  const [breathTargetCycles, setBreathTargetCycles] = useState<number>(5);
  const [breathElapsedSeconds, setBreathElapsedSeconds] = useState<number>(0);
  const [breathRunning, setBreathRunning] = useState(false);
  const [breathCompleted, setBreathCompleted] = useState(false);
  const loggedCyclesRef = useRef(0);

  // Global ambient audio + sleep timer state
  const [audioMix, setAudioMix] = useState<AudioMixState>(DEFAULT_AUDIO_MIX);
  const [sleepDurationMinutes, setSleepDurationMinutes] = useState<number | null>(null);
  const [sleepSecondsLeft, setSleepSecondsLeft] = useState<number | null>(null);

  const language = state.language;
  const t = CONTENT[language];
  const isRtl = language === 'ar';
  const todayEntry = useMemo(() => getOrCreateTodayEntry(state.entries), [state.entries]);

  const anyAudioPlaying =
    audioMix.rain > 0 ||
    audioMix.wind > 0 ||
    audioMix.stream > 0 ||
    audioMix.whiteNoise > 0 ||
    (audioMix.musicPlaying && audioMix.music > 0);

  // Sync HTML lang/dir & document title with active language
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.title =
      language === 'ar'
        ? 'غاية | Ghayah by Domino Effect'
        : 'Ghayah | Student Calm & Focus by Domino Effect';
  }, [language, isRtl]);

  // Persist app state to localStorage
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  // Sync browser URL param cleanly
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (page === 'home') {
      url.searchParams.delete('page');
    } else {
      url.searchParams.set('page', page);
    }
    window.history.replaceState({}, '', url.toString());
  }, [page]);

  // Apply Web Audio mixer changes
  useEffect(() => {
    audioEngine.applyMix(audioMix);
  }, [audioMix]);

  // Keep today's entry updater convenient
  const updateTodayEntry = useCallback(
    (updater: (current: ReturnType<typeof getOrCreateTodayEntry>) => ReturnType<typeof getOrCreateTodayEntry>) => {
      setState((prev) => {
        const key = getDateKey();
        const current = getOrCreateTodayEntry(prev.entries);
        return {
          ...prev,
          entries: {
            ...prev.entries,
            [key]: updater(current),
          },
        };
      });
    },
    []
  );

  const logFocusSession = useCallback(
    (minutesToAdd: number) => {
      const safeMins = Math.max(1, Math.round(minutesToAdd));
      updateTodayEntry((current) => ({
        ...current,
        focusSessions: (current.focusSessions || 0) + 1,
        focusMinutes: (current.focusMinutes || 0) + safeMins,
      }));
    },
    [updateTodayEntry]
  );

  // Timer ticking interval (countdown for preset modes, count-up for stopwatch focus)
  const isStopwatchFocus = timerTechnique === 'stopwatch' && timerMode === 'focus';

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerSeconds((prev) => {
        if (isStopwatchFocus) {
          return prev + 1;
        }
        if (prev <= 1) {
          window.clearInterval(id);
          setTimerRunning(false);
          setTimerJustCompleted(true);
          audioEngine.playChime();
          if (timerMode === 'focus') {
            logFocusSession(timerDurationMinutes);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, isStopwatchFocus, timerMode, timerDurationMinutes, logFocusSession]);

  // Breathing interval
  useEffect(() => {
    if (!breathRunning) return;
    const cfg = BREATHING_PATTERNS[breathPattern];
    const cycleDuration = cfg.inhale + cfg.holdIn + cfg.exhale + cfg.holdOut;
    const maxSeconds = cycleDuration * breathTargetCycles;

    const id = window.setInterval(() => {
      setBreathElapsedSeconds((prev) => {
        const next = prev + 1;
        const completedCycles = Math.floor(next / cycleDuration);
        if (completedCycles > loggedCyclesRef.current) {
          const delta = completedCycles - loggedCyclesRef.current;
          loggedCyclesRef.current = completedCycles;
          updateTodayEntry((current) => ({
            ...current,
            breathingCycles: (current.breathingCycles || 0) + delta,
          }));
        }
        if (next >= maxSeconds) {
          window.clearInterval(id);
          setBreathRunning(false);
          setBreathCompleted(true);
          audioEngine.playChime();
          return maxSeconds;
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [breathRunning, breathPattern, breathTargetCycles, updateTodayEntry]);

  // Sleep timer interval
  useEffect(() => {
    if (sleepSecondsLeft === null) return;
    if (sleepSecondsLeft <= 0) {
      setAudioMix((prev) => ({
        ...prev,
        rain: 0,
        wind: 0,
        stream: 0,
        whiteNoise: 0,
        musicPlaying: false,
      }));
      setQuickSound('off');
      audioEngine.muteAll();
      setSleepDurationMinutes(null);
      setSleepSecondsLeft(null);
      return;
    }
    const id = window.setInterval(() => {
      setSleepSecondsLeft((prev) => (prev === null ? null : Math.max(0, prev - 1)));
    }, 1000);
    return () => window.clearInterval(id);
  }, [sleepSecondsLeft]);

  // Navigation handler
  const handleNavigate = useCallback((nextPage: PageId) => {
    setPage(nextPage);
    if (nextPage === 'timer') {
      setTimerFloatingDismissed(false);
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleToggleLanguage = useCallback(() => {
    setState((prev) => ({
      ...prev,
      language: prev.language === 'ar' ? 'en' : 'ar',
    }));
  }, []);

  // Audio handlers
  const handleUpdateAudio = useCallback((partial: Partial<AudioMixState>) => {
    setAudioMix((prev) => ({ ...prev, ...partial }));
  }, []);

  const handleMuteAll = useCallback(() => {
    setAudioMix((prev) => ({
      ...prev,
      rain: 0,
      wind: 0,
      stream: 0,
      whiteNoise: 0,
      musicPlaying: false,
    }));
    setQuickSound('off');
    setSleepDurationMinutes(null);
    setSleepSecondsLeft(null);
    audioEngine.muteAll();
  }, []);

  const handleApplyPreset = useCallback(
    (preset: 'rainStudy' | 'whiteNoise' | 'forest' | 'chopinEvening') => {
      if (preset === 'rainStudy') {
        setAudioMix({ rain: 0.65, wind: 0.15, stream: 0, whiteNoise: 0.15, music: 0.5, musicPlaying: false });
        setQuickSound('rain');
      } else if (preset === 'whiteNoise') {
        setAudioMix({ rain: 0, wind: 0, stream: 0, whiteNoise: 0.65, music: 0.5, musicPlaying: false });
        setQuickSound('whiteNoise');
      } else if (preset === 'forest') {
        setAudioMix({ rain: 0.25, wind: 0.55, stream: 0.55, whiteNoise: 0, music: 0.5, musicPlaying: false });
        setQuickSound('off');
      } else {
        setAudioMix({ rain: 0.18, wind: 0, stream: 0, whiteNoise: 0, music: 0.65, musicPlaying: true });
        setQuickSound('off');
      }
    },
    []
  );

  const handleSetSleepTimer = useCallback((minutes: number | null) => {
    setSleepDurationMinutes(minutes);
    setSleepSecondsLeft(minutes === null ? null : minutes * 60);
  }, []);

  // Timer handlers
  const getDurationFor = (tech: TimerTechnique, mode: TimerMode): number => {
    const cfg = TIMER_TECHNIQUES[tech];
    if (mode === 'short-break') return cfg.shortBreakMinutes;
    if (mode === 'long-break') return cfg.longBreakMinutes;
    return cfg.isStopwatch ? 25 : cfg.focusMinutes;
  };

  const handleChangeTechnique = useCallback((tech: TimerTechnique) => {
    setTimerTechnique(tech);
    setTimerMode('focus');
    setTimerRunning(false);
    setTimerJustCompleted(false);
    setTimerFloatingDismissed(false);
    const nextMins = getDurationFor(tech, 'focus');
    setTimerDurationMinutes(nextMins);
    setTimerSeconds(tech === 'stopwatch' ? 0 : nextMins * 60);
    setState((prev) => ({
      ...prev,
      timerTechnique: tech,
      selectedDuration: tech === 'stopwatch' ? prev.selectedDuration : nextMins,
    }));
  }, []);

  const handleChangeTimerMode = useCallback(
    (mode: TimerMode) => {
      setTimerMode(mode);
      setTimerRunning(false);
      setTimerJustCompleted(false);
      const nextMins = getDurationFor(timerTechnique, mode);
      setTimerDurationMinutes(nextMins);
      setTimerSeconds(timerTechnique === 'stopwatch' && mode === 'focus' ? 0 : nextMins * 60);
    },
    [timerTechnique]
  );

  const handleChangeTimerDuration = useCallback((minutes: number) => {
    setTimerRunning(false);
    setTimerJustCompleted(false);
    setTimerDurationMinutes(minutes);
    setTimerSeconds(minutes * 60);
    setState((prev) => ({ ...prev, selectedDuration: minutes }));
  }, []);

  const handleTimerStartPause = useCallback(() => {
    setTimerJustCompleted(false);
    setTimerFloatingDismissed(false);
    if (!isStopwatchFocus && timerSeconds === 0) {
      setTimerSeconds(timerDurationMinutes * 60);
    }
    setTimerRunning((prev) => !prev);
  }, [isStopwatchFocus, timerSeconds, timerDurationMinutes]);

  const handleTimerReset = useCallback(() => {
    setTimerRunning(false);
    setTimerJustCompleted(false);
    setTimerSeconds(isStopwatchFocus ? 0 : timerDurationMinutes * 60);
  }, [isStopwatchFocus, timerDurationMinutes]);

  const handleTimerCompleteNow = useCallback(() => {
    setTimerRunning(false);
    setTimerJustCompleted(true);
    audioEngine.playChime();
    if (isStopwatchFocus) {
      const elapsedMins = Math.max(1, Math.round(timerSeconds / 60));
      logFocusSession(elapsedMins);
      setTimerSeconds(0);
    } else if (timerMode === 'focus') {
      logFocusSession(timerDurationMinutes);
      setTimerSeconds(timerDurationMinutes * 60);
    }
  }, [isStopwatchFocus, timerSeconds, timerMode, timerDurationMinutes, logFocusSession]);

  const handleQuickSound = useCallback((sound: 'off' | 'rain' | 'whiteNoise') => {
    setQuickSound(sound);
    if (sound === 'off') {
      setAudioMix((prev) => ({ ...prev, rain: 0, whiteNoise: 0 }));
    } else if (sound === 'rain') {
      setAudioMix((prev) => ({ ...prev, rain: 0.55, whiteNoise: 0 }));
    } else {
      setAudioMix((prev) => ({ ...prev, rain: 0, whiteNoise: 0.55 }));
    }
  }, []);

  const hasTimerProgress = isStopwatchFocus
    ? timerSeconds > 0
    : timerSeconds > 0 && timerSeconds < timerDurationMinutes * 60;

  // Breathing handlers
  const handleChangeBreathPattern = useCallback((pattern: BreathingPatternId) => {
    setBreathPattern(pattern);
    setBreathRunning(false);
    setBreathCompleted(false);
    setBreathElapsedSeconds(0);
    loggedCyclesRef.current = 0;
  }, []);

  const handleChangeBreathTarget = useCallback((cycles: number) => {
    setBreathTargetCycles(cycles);
    setBreathRunning(false);
    setBreathCompleted(false);
    setBreathElapsedSeconds(0);
    loggedCyclesRef.current = 0;
  }, []);

  const handleToggleBreathRun = useCallback(() => {
    if (breathCompleted) {
      setBreathElapsedSeconds(0);
      loggedCyclesRef.current = 0;
      setBreathCompleted(false);
      setBreathRunning(true);
      return;
    }
    setBreathRunning((prev) => !prev);
  }, [breathCompleted]);

  const handleResetBreath = useCallback(() => {
    setBreathRunning(false);
    setBreathCompleted(false);
    setBreathElapsedSeconds(0);
    loggedCyclesRef.current = 0;
  }, []);

  // Quiz handlers
  const handleQuizAnswer = useCallback(
    (questionId: string, value: QuizAnswerValue) => {
      updateTodayEntry((current) => ({
        ...current,
        quizAnswers: {
          ...current.quizAnswers,
          [questionId]: value,
        },
      }));
    },
    [updateTodayEntry]
  );

  const handleSelectPersonality = useCallback((code: PersonalityCode | null) => {
    setState((prev) => ({ ...prev, personalityType: code }));
  }, []);

  const handleToggleSport = useCallback((sport: SportKey) => {
    setState((prev) => ({
      ...prev,
      selectedSports: prev.selectedSports.includes(sport)
        ? prev.selectedSports.filter((s) => s !== sport)
        : [...prev.selectedSports, sport],
    }));
  }, []);

  const handleToggleHobby = useCallback((hobby: HobbyKey) => {
    setState((prev) => ({
      ...prev,
      selectedHobbies: prev.selectedHobbies.includes(hobby)
        ? prev.selectedHobbies.filter((h) => h !== hobby)
        : [...prev.selectedHobbies, hobby],
    }));
  }, []);

  const handleResetQuiz = useCallback(() => {
    updateTodayEntry((current) => ({ ...current, quizAnswers: {} }));
    setState((prev) => ({
      ...prev,
      personalityType: null,
      selectedSports: [],
      selectedHobbies: [],
    }));
  }, [updateTodayEntry]);

  // Habits handlers
  const handleToggleHabit = useCallback(
    (habit: HabitKey) => {
      updateTodayEntry((current) => ({
        ...current,
        habits: {
          ...current.habits,
          [habit]: !current.habits?.[habit],
        },
      }));
    },
    [updateTodayEntry]
  );

  const handleAddCustomHabit = useCallback((title: string) => {
    setState((prev) => ({
      ...prev,
      customHabits: [{ id: makeId('ch'), title }, ...prev.customHabits].slice(0, 20),
    }));
  }, []);

  const handleToggleCustomHabit = useCallback(
    (id: string) => {
      updateTodayEntry((current) => ({
        ...current,
        customHabitsDone: {
          ...current.customHabitsDone,
          [id]: !current.customHabitsDone?.[id],
        },
      }));
    },
    [updateTodayEntry]
  );

  const handleDeleteCustomHabit = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      customHabits: prev.customHabits.filter((h) => h.id !== id),
    }));
  }, []);

  const handleSelectMood = useCallback(
    (mood: MoodKey) => {
      updateTodayEntry((current) => ({
        ...current,
        mood: current.mood === mood ? null : mood,
      }));
    },
    [updateTodayEntry]
  );

  const handleDailyNoteChange = useCallback(
    (text: string) => {
      updateTodayEntry((current) => ({ ...current, journalNote: text }));
    },
    [updateTodayEntry]
  );

  // Tasks handlers
  const handleAddTask = useCallback((text: string) => {
    setState((prev) => ({
      ...prev,
      tasks: [{ id: makeId('task'), text, done: false }, ...prev.tasks].slice(0, 30),
    }));
  }, []);

  const handleToggleTask = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      ),
    }));
  }, []);

  const handleDeleteTask = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((task) => task.id !== id),
    }));
  }, []);

  const handleClearDoneTasks = useCallback(() => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((task) => !task.done),
    }));
  }, []);

  // Journal handlers
  const handleAddJournalEntry = useCallback(
    (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => {
      const next: JournalEntry = {
        ...entry,
        id: makeId('jrn'),
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        journalEntries: [next, ...prev.journalEntries].slice(0, 50),
      }));
    },
    []
  );

  const handleDeleteJournalEntry = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      journalEntries: prev.journalEntries.filter((entry) => entry.id !== id),
    }));
  }, []);

  // Notes handlers
  const handleAddNote = useCallback((title: string, body: string, tint: NoteTint) => {
    const next: CalmNote = {
      id: makeId('note'),
      title,
      body,
      tint,
      pinned: false,
      updatedAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      notes: [next, ...prev.notes].slice(0, 60),
    }));
  }, []);

  const handleTogglePinNote = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)),
    }));
  }, []);

  const handleDeleteNote = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== id),
    }));
  }, []);

  // Sports & hobbies handlers
  const handleLogSportSession = useCallback(
    (activity: SportKey, minutes: number, note: string) => {
      const dateKey = getDateKey();
      const session: SportSession = {
        id: makeId('sp'),
        dateKey,
        activity,
        minutes,
        note,
      };
      setState((prev) => {
        const entry = prev.entries[dateKey] ?? createEmptyEntry(dateKey);
        return {
          ...prev,
          sportSessions: [session, ...prev.sportSessions].slice(0, 100),
          entries: {
            ...prev.entries,
            [dateKey]: {
              ...entry,
              sportMinutes: (entry.sportMinutes || 0) + minutes,
            },
          },
        };
      });
    },
    []
  );

  const handleDeleteSportSession = useCallback((id: string) => {
    setState((prev) => {
      const target = prev.sportSessions.find((s) => s.id === id);
      const nextSessions = prev.sportSessions.filter((s) => s.id !== id);
      if (!target) {
        return { ...prev, sportSessions: nextSessions };
      }
      const existing = prev.entries[target.dateKey];
      if (!existing) {
        return { ...prev, sportSessions: nextSessions };
      }
      return {
        ...prev,
        sportSessions: nextSessions,
        entries: {
          ...prev.entries,
          [target.dateKey]: {
            ...existing,
            sportMinutes: Math.max(0, (existing.sportMinutes || 0) - target.minutes),
          },
        },
      };
    });
  }, []);

  const handleToggleHobbyDone = useCallback(
    (hobby: HobbyKey) => {
      updateTodayEntry((current) => ({
        ...current,
        hobbiesDone: {
          ...current.hobbiesDone,
          [hobby]: !current.hobbiesDone?.[hobby],
        },
      }));
    },
    [updateTodayEntry]
  );

  // Educate handlers
  const handleToggleReadArticle = useCallback((articleId: string) => {
    setState((prev) => ({
      ...prev,
      readArticles: prev.readArticles.includes(articleId)
        ? prev.readArticles.filter((id) => id !== articleId)
        : [...prev.readArticles, articleId],
    }));
  }, []);

  const handleToggleBookmarkArticle = useCallback((articleId: string) => {
    setState((prev) => ({
      ...prev,
      bookmarkedArticles: prev.bookmarkedArticles.includes(articleId)
        ? prev.bookmarkedArticles.filter((id) => id !== articleId)
        : [...prev.bookmarkedArticles, articleId],
    }));
  }, []);

  // Tracking handlers
  const handleSelectSocialHours = useCallback(
    (hours: number) => {
      updateTodayEntry((current) => ({ ...current, socialHours: hours }));
    },
    [updateTodayEntry]
  );

  const handleChangeSocialGoal = useCallback((goal: number) => {
    setState((prev) => ({ ...prev, socialGoalHours: goal }));
  }, []);

  // Relax scene handler
  const handleSelectRelaxScene = useCallback((scene: RelaxSceneId) => {
    setState((prev) => ({ ...prev, relaxScene: scene }));
  }, []);

  // Reset all browser-saved data
  const handleClearAllData = useCallback(() => {
    clearAppState();
    audioEngine.muteAll();
    setAudioMix(DEFAULT_AUDIO_MIX);
    setQuickSound('off');
    setTimerRunning(false);
    setTimerTechnique('pomodoro');
    setTimerMode('focus');
    setTimerDurationMinutes(25);
    setTimerSeconds(25 * 60);
    setBreathRunning(false);
    setBreathElapsedSeconds(0);
    loggedCyclesRef.current = 0;
    setState((prev) => ({
      language: prev.language,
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
    }));
  }, []);

  // Exact Domino Effect slide styling map (ALWAYS uses bg-slide-* classes from src/index.css)
  const shellConfig: {
    bgClassName: string;
    navTheme: NavTheme;
    navAlign: 'start' | 'end';
    badgeText?: string;
    badgeStyle: BadgeStyle;
    badgeTarget?: PageId;
    scenicBackgroundUrl?: string;
    scenicCropTop?: boolean;
  } = (() => {
    switch (page) {
      case 'home':
        return {
          bgClassName: 'bg-slide-lavender',
          navTheme: 'dark-on-light',
          navAlign: 'start',
          badgeText: t.badges.brand,
          badgeStyle: 'dark-right',
          badgeTarget: 'about',
        };
      case 'about':
        return {
          bgClassName: 'bg-slide-slate',
          navTheme: 'light-on-dark',
          navAlign: 'start',
          badgeStyle: 'none',
        };
      case 'features':
        return {
          bgClassName: 'bg-slide-lavender-soft',
          navTheme: 'dark-on-light',
          navAlign: 'end',
          badgeText: t.badges.features,
          badgeStyle: 'dark-left',
          badgeTarget: 'home',
        };
      case 'quiz':
        return {
          bgClassName: 'bg-slide-lavender',
          navTheme: 'dark-on-light',
          navAlign: 'end',
          badgeText: t.badges.features,
          badgeStyle: 'dark-left',
          badgeTarget: 'features',
        };
      case 'habits':
        return {
          bgClassName: 'bg-slide-slate',
          navTheme: 'light-on-dark',
          navAlign: 'end',
          badgeText: t.badges.habits,
          badgeStyle: 'light-left',
          badgeTarget: 'features',
        };
      case 'timer':
        return {
          bgClassName: 'bg-slide-teal',
          navTheme: 'light-on-dark',
          navAlign: 'end',
          badgeText: t.badges.focusTime,
          badgeStyle: 'light-left',
          badgeTarget: 'features',
        };
      case 'breathing':
        return {
          bgClassName: 'bg-slide-calm-blue',
          navTheme: 'light-on-dark',
          navAlign: 'end',
          badgeText: t.badges.breathing,
          badgeStyle: 'light-left',
          badgeTarget: 'features',
        };
      case 'relax':
        return {
          bgClassName: 'bg-[#2c4654]',
          navTheme: 'light-on-scenic',
          navAlign: 'end',
          badgeText: t.badges.relaxTime,
          badgeStyle: 'light-left',
          badgeTarget: 'features',
          scenicBackgroundUrl: RELAX_IMAGES[state.relaxScene],
          scenicCropTop:
            state.relaxScene === 'relax-1' ||
            state.relaxScene === 'relax-2' ||
            state.relaxScene === 'relax-3',
        };
      case 'journal':
        return {
          bgClassName: 'bg-slide-lavender-soft',
          navTheme: 'dark-on-light',
          navAlign: 'end',
          badgeText: t.badges.journal,
          badgeStyle: 'dark-left',
          badgeTarget: 'features',
        };
      case 'notes':
        return {
          bgClassName: 'bg-slide-lavender',
          navTheme: 'dark-on-light',
          navAlign: 'end',
          badgeText: t.badges.notes,
          badgeStyle: 'dark-left',
          badgeTarget: 'features',
        };
      case 'sports':
        return {
          bgClassName: 'bg-slide-slate',
          navTheme: 'light-on-dark',
          navAlign: 'end',
          badgeText: t.badges.sports,
          badgeStyle: 'light-left',
          badgeTarget: 'features',
        };
      case 'educate':
        return {
          bgClassName: 'bg-slide-lavender-soft',
          navTheme: 'dark-on-light',
          navAlign: 'end',
          badgeText: t.badges.educate,
          badgeStyle: 'dark-left',
          badgeTarget: 'features',
        };
      case 'tracking':
        return {
          bgClassName: 'bg-slide-lavender',
          navTheme: 'dark-on-light',
          navAlign: 'end',
          badgeText: t.badges.tracking,
          badgeStyle: 'dark-left',
          badgeTarget: 'features',
        };
    }
  })();

  const floatingTimer = {
    visible: page !== 'timer' && !timerFloatingDismissed && (timerRunning || hasTimerProgress),
    seconds: timerSeconds,
    isRunning: timerRunning,
    label:
      timerMode === 'focus'
        ? t.timer.techniques[timerTechnique].name
        : t.timer.modes[timerMode],
    onToggleRun: handleTimerStartPause,
    onOpen: () => handleNavigate('timer'),
    onClose: () => {
      setTimerRunning(false);
      setTimerFloatingDismissed(true);
    },
  };

  return (
    <AppShell
      pageId={page}
      language={language}
      onToggleLanguage={handleToggleLanguage}
      onNavigate={handleNavigate}
      bgClassName={shellConfig.bgClassName}
      navTheme={shellConfig.navTheme}
      navAlign={shellConfig.navAlign}
      badgeText={shellConfig.badgeText}
      badgeStyle={shellConfig.badgeStyle}
      badgeTarget={shellConfig.badgeTarget}
      scenicBackgroundUrl={shellConfig.scenicBackgroundUrl}
      scenicCropTop={shellConfig.scenicCropTop}
      showIntroFooter={page === 'home' || page === 'about'}
      showBackToFeatures={FEATURE_PAGES.includes(page as Exclude<PageId, 'home' | 'about' | 'features'>)}
      anyAudioPlaying={anyAudioPlaying}
      onStopAllAudio={handleMuteAll}
      floatingTimer={floatingTimer}
    >
      {page === 'home' && <HomeSlide language={language} onNavigate={handleNavigate} />}

      {page === 'about' && <AboutSlide language={language} />}

      {page === 'features' && (
        <FeaturesHub
          language={language}
          entries={state.entries}
          todayEntry={todayEntry}
          readArticlesCount={state.readArticles.length}
          journalCount={state.journalEntries.length}
          customHabitsCount={state.customHabits.length}
          onNavigate={handleNavigate}
          onClearAllData={handleClearAllData}
        />
      )}

      {page === 'quiz' && (
        <QuizSlide
          language={language}
          answers={todayEntry.quizAnswers}
          personalityType={state.personalityType}
          selectedSports={state.selectedSports}
          selectedHobbies={state.selectedHobbies}
          onAnswer={handleQuizAnswer}
          onSelectPersonality={handleSelectPersonality}
          onToggleSport={handleToggleSport}
          onToggleHobby={handleToggleHobby}
          onReset={handleResetQuiz}
          onNavigate={handleNavigate}
        />
      )}

      {page === 'habits' && (
        <HabitsSlide
          language={language}
          todayEntry={todayEntry}
          entries={state.entries}
          customHabits={state.customHabits}
          onToggleHabit={handleToggleHabit}
          onAddCustomHabit={handleAddCustomHabit}
          onToggleCustomHabit={handleToggleCustomHabit}
          onDeleteCustomHabit={handleDeleteCustomHabit}
          onSelectMood={handleSelectMood}
          onJournalChange={handleDailyNoteChange}
        />
      )}

      {page === 'timer' && (
        <TimerView
          language={language}
          technique={timerTechnique}
          mode={timerMode}
          durationMinutes={timerDurationMinutes}
          displaySeconds={timerSeconds}
          isRunning={timerRunning}
          justCompleted={timerJustCompleted}
          tasks={state.tasks}
          quickSound={quickSound}
          onChangeTechnique={handleChangeTechnique}
          onChangeMode={handleChangeTimerMode}
          onChangeDuration={handleChangeTimerDuration}
          onStartPause={handleTimerStartPause}
          onReset={handleTimerReset}
          onCompleteNow={handleTimerCompleteNow}
          onChangeQuickSound={handleQuickSound}
          onAddTask={handleAddTask}
          onToggleTask={handleToggleTask}
          onDeleteTask={handleDeleteTask}
          onClearDoneTasks={handleClearDoneTasks}
        />
      )}

      {page === 'breathing' && (
        <BreathingSlide
          language={language}
          patternId={breathPattern}
          targetCycles={breathTargetCycles}
          elapsedSeconds={breathElapsedSeconds}
          isRunning={breathRunning}
          isCompleted={breathCompleted}
          cyclesToday={todayEntry.breathingCycles || 0}
          onChangePattern={handleChangeBreathPattern}
          onChangeTarget={handleChangeBreathTarget}
          onToggleRun={handleToggleBreathRun}
          onReset={handleResetBreath}
        />
      )}

      {page === 'relax' && (
        <RelaxationSlide
          language={language}
          scene={state.relaxScene}
          audioMix={audioMix}
          sleepSecondsLeft={sleepSecondsLeft}
          sleepDurationMinutes={sleepDurationMinutes}
          onSelectScene={handleSelectRelaxScene}
          onUpdateAudio={handleUpdateAudio}
          onApplyPreset={handleApplyPreset}
          onMuteAll={handleMuteAll}
          onSetSleepTimer={handleSetSleepTimer}
        />
      )}

      {page === 'journal' && (
        <JournalSlide
          language={language}
          entries={state.journalEntries}
          onAddEntry={handleAddJournalEntry}
          onDeleteEntry={handleDeleteJournalEntry}
        />
      )}

      {page === 'notes' && (
        <NotesSlide
          language={language}
          notes={state.notes}
          onAddNote={handleAddNote}
          onTogglePin={handleTogglePinNote}
          onDeleteNote={handleDeleteNote}
        />
      )}

      {page === 'sports' && (
        <SportsSlide
          language={language}
          todayEntry={todayEntry}
          selectedSports={state.selectedSports}
          selectedHobbies={state.selectedHobbies}
          sessions={state.sportSessions}
          onLogSession={handleLogSportSession}
          onDeleteSession={handleDeleteSportSession}
          onToggleHobbyDone={handleToggleHobbyDone}
        />
      )}

      {page === 'educate' && (
        <EducateSlide
          language={language}
          readArticles={state.readArticles}
          bookmarkedArticles={state.bookmarkedArticles}
          onToggleRead={handleToggleReadArticle}
          onToggleBookmark={handleToggleBookmarkArticle}
        />
      )}

      {page === 'tracking' && (
        <TrackingSlide
          language={language}
          todayEntry={todayEntry}
          entries={state.entries}
          socialGoalHours={state.socialGoalHours}
          journalCount={state.journalEntries.length}
          onSelectHours={handleSelectSocialHours}
          onChangeGoal={handleChangeSocialGoal}
        />
      )}
    </AppShell>
  );
}
