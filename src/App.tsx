import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AppStorageState,
  AudioMixState,
  ChatMessage,
  DailyEntry,
  Language,
  QuizAnswers,
  SlideId,
} from './types';
import { CONTENT, RELAX_IMAGES, SLIDE_ORDER } from './i18n/content';
import {
  calculateAverageSocialHours,
  calculateHabitStreak,
  generateOfflineReply,
  getBreathPhase,
  getDateKey,
} from './utils/wellness';
import {
  clearAppState,
  getOrCreateTodayEntry,
  loadAppState,
  saveAppState,
} from './utils/storage';
import { audioEngine } from './utils/audioEngine';
import { SlideShell } from './components/SlideShell';
import {
  AboutSlide,
  HabitSlide,
  HomeSlide,
  QuizSlide,
} from './components/slides/IntroAndCheckinSlides';
import {
  BreathingSlide,
  PomodoroSlide,
  RelaxationSlide,
  TimerSetupSlide,
} from './components/slides/FocusAndCalmSlides';
import {
  ContactSlide,
  DomibotSlide,
  EducateSlide,
  TrackingSlide,
} from './components/slides/InsightsAndContactSlides';

const INITIAL_AUDIO_MIX: AudioMixState = {
  rain: 0,
  wind: 0,
  stream: 0,
  whiteNoise: 0,
  music: 0.55,
  musicPlaying: false,
};

function getInitialSlide(): SlideId {
  if (typeof window === 'undefined') return 'home';
  const params = new URLSearchParams(window.location.search);
  const requested = params.get('slide') as SlideId | null;
  if (requested && SLIDE_ORDER.includes(requested)) {
    return requested;
  }
  if (params.get('autostart') === '1') {
    return 'quiz';
  }
  return 'home';
}

export default function App() {
  const [appState, setAppState] = useState<AppStorageState>(() => loadAppState());
  const [slideId, setSlideId] = useState<SlideId>(() => getInitialSlide());

  // Pomodoro timer state (timestamp-based so tab switches never drift)
  const [secondsLeft, setSecondsLeft] = useState<number>(() => loadAppState().selectedDuration * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerCompleted, setTimerCompleted] = useState(false);
  const endTimeRef = useRef<number | null>(null);

  // Breathing state (4s inhale, 4s hold, 6s exhale)
  const [breathActive, setBreathActive] = useState(false);
  const [breathElapsed, setBreathElapsed] = useState(0);
  const lastRecordedCycleRef = useRef(0);

  // Audio soundscape state
  const [audioMix, setAudioMix] = useState<AudioMixState>(INITIAL_AUDIO_MIX);

  // DOMIBOT request state
  const [isSendingChat, setIsSendingChat] = useState(false);

  const language: Language = appState.language;
  const t = CONTENT[language];
  const todayKey = getDateKey();
  const todayEntry: DailyEntry = useMemo(
    () => getOrCreateTodayEntry(appState.entries),
    [appState.entries]
  );

  // Persist app state cleanly
  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  // Sync HTML lang and dir attributes
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  // Sync Web Audio engine when audio mix changes
  useEffect(() => {
    audioEngine.applyMix(audioMix);
  }, [audioMix]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      audioEngine.muteAll();
    };
  }, []);

  const updateTodayEntry = useCallback(
    (updater: (entry: DailyEntry) => DailyEntry) => {
      setAppState((prev) => {
        const current = getOrCreateTodayEntry(prev.entries);
        const updated = updater(current);
        return {
          ...prev,
          entries: {
            ...prev.entries,
            [todayKey]: updated,
          },
        };
      });
    },
    [todayKey]
  );

  // Pomodoro countdown ticker
  useEffect(() => {
    if (!timerRunning) return;

    if (endTimeRef.current === null) {
      endTimeRef.current = Date.now() + secondsLeft * 1000;
    }

    const interval = window.setInterval(() => {
      if (endTimeRef.current === null) return;
      const remaining = Math.max(0, Math.ceil((endTimeRef.current - Date.now()) / 1000));
      setSecondsLeft(remaining);

      if (remaining === 0) {
        window.clearInterval(interval);
        endTimeRef.current = null;
        setTimerRunning(false);
        setTimerCompleted(true);
        audioEngine.playChime();
        updateTodayEntry((entry) => ({
          ...entry,
          focusSessions: entry.focusSessions + 1,
          focusMinutes: entry.focusMinutes + appState.selectedDuration,
        }));
      }
    }, 250);

    return () => window.clearInterval(interval);
  }, [timerRunning, secondsLeft, appState.selectedDuration, updateTodayEntry]);

  // Breathing timer ticker
  useEffect(() => {
    if (!breathActive) return;

    const startTick = Date.now();
    const baseElapsed = breathElapsed;

    const interval = window.setInterval(() => {
      const nextElapsed = baseElapsed + (Date.now() - startTick) / 1000;
      setBreathElapsed(nextElapsed);
      const cycle = getBreathPhase(nextElapsed).cycleCount;
      if (cycle > lastRecordedCycleRef.current) {
        const delta = cycle - lastRecordedCycleRef.current;
        lastRecordedCycleRef.current = cycle;
        updateTodayEntry((entry) => ({
          ...entry,
          breathingCycles: entry.breathingCycles + delta,
        }));
      }
    }, 100);

    return () => window.clearInterval(interval);
  }, [breathActive]);

  const navigateTo = useCallback((target: SlideId) => {
    setSlideId(target);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const currentIdx = SLIDE_ORDER.indexOf(slideId);

  const goNext = useCallback(() => {
    const nextIdx = (currentIdx + 1) % SLIDE_ORDER.length;
    navigateTo(SLIDE_ORDER[nextIdx]);
  }, [currentIdx, navigateTo]);

  const goPrev = useCallback(() => {
    const prevIdx = (currentIdx - 1 + SLIDE_ORDER.length) % SLIDE_ORDER.length;
    navigateTo(SLIDE_ORDER[prevIdx]);
  }, [currentIdx, navigateTo]);

  // Subtle keyboard arrow navigation when not typing in an input
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev]);

  const handleToggleLanguage = () => {
    setAppState((prev) => ({
      ...prev,
      language: prev.language === 'ar' ? 'en' : 'ar',
    }));
  };

  const handleSelectDuration = (minutes: 25 | 35 | 45) => {
    setAppState((prev) => ({ ...prev, selectedDuration: minutes }));
    endTimeRef.current = null;
    setTimerRunning(false);
    setTimerCompleted(false);
    setSecondsLeft(minutes * 60);
  };

  const handleStartFromSetup = () => {
    endTimeRef.current = Date.now() + appState.selectedDuration * 60 * 1000;
    setSecondsLeft(appState.selectedDuration * 60);
    setTimerCompleted(false);
    setTimerRunning(true);
    navigateTo('pomodoro');
  };

  const handleTogglePomodoro = () => {
    if (timerRunning) {
      endTimeRef.current = null;
      setTimerRunning(false);
    } else {
      const baseSeconds = timerCompleted || secondsLeft === 0 ? appState.selectedDuration * 60 : secondsLeft;
      setSecondsLeft(baseSeconds);
      setTimerCompleted(false);
      endTimeRef.current = Date.now() + baseSeconds * 1000;
      setTimerRunning(true);
    }
  };

  const handleResetPomodoro = () => {
    endTimeRef.current = null;
    setTimerRunning(false);
    setTimerCompleted(false);
    setSecondsLeft(appState.selectedDuration * 60);
  };

  const handleCompletePomodoroNow = () => {
    const elapsedMinutes = Math.max(
      1,
      Math.round((appState.selectedDuration * 60 - secondsLeft) / 60) || appState.selectedDuration
    );
    endTimeRef.current = null;
    setTimerRunning(false);
    setTimerCompleted(true);
    setSecondsLeft(0);
    audioEngine.playChime();
    updateTodayEntry((entry) => ({
      ...entry,
      focusSessions: entry.focusSessions + 1,
      focusMinutes: entry.focusMinutes + elapsedMinutes,
    }));
  };

  const handleToggleBreath = () => {
    setBreathActive((prev) => !prev);
  };

  const handleResetBreath = () => {
    setBreathActive(false);
    setBreathElapsed(0);
    lastRecordedCycleRef.current = 0;
  };

  const handleAudioChange = (patch: Partial<AudioMixState>) => {
    setAudioMix((prev) => ({ ...prev, ...patch }));
  };

  const handleMuteAll = () => {
    setAudioMix((prev) => ({
      ...prev,
      rain: 0,
      wind: 0,
      stream: 0,
      whiteNoise: 0,
      musicPlaying: false,
    }));
    audioEngine.muteAll();
  };

  const handleQuizAnswer = (field: keyof QuizAnswers, value: boolean) => {
    updateTodayEntry((entry) => ({
      ...entry,
      quiz: {
        ...entry.quiz,
        [field]: value,
      },
    }));
  };

  const handleSendChat = async (text: string) => {
    const clean = text.trim();
    if (!clean || isSendingChat) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: clean,
      timestamp: new Date().toISOString(),
    };

    const historySnapshot = appState.chatHistory.slice(-8);

    setAppState((prev) => ({
      ...prev,
      chatHistory: [...prev.chatHistory, userMsg].slice(-40),
    }));
    setIsSendingChat(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: clean,
          language,
          history: historySnapshot.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      if (!response.ok) {
        throw new Error('chat_http_error');
      }

      const data = (await response.json()) as {
        reply?: string;
        source?: 'gemini' | 'offline';
      };

      const replyText =
        typeof data.reply === 'string' && data.reply.trim()
          ? data.reply.trim()
          : generateOfflineReply(clean, language);

      const botMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: replyText,
        source: data.source === 'gemini' ? 'gemini' : 'offline',
        timestamp: new Date().toISOString(),
      };

      setAppState((prev) => ({
        ...prev,
        chatHistory: [...prev.chatHistory, botMsg].slice(-40),
      }));
    } catch {
      const fallbackMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: generateOfflineReply(clean, language),
        source: 'offline',
        timestamp: new Date().toISOString(),
      };
      setAppState((prev) => ({
        ...prev,
        chatHistory: [...prev.chatHistory, fallbackMsg].slice(-40),
      }));
    } finally {
      setIsSendingChat(false);
    }
  };

  const handleClearChat = () => {
    setAppState((prev) => ({ ...prev, chatHistory: [] }));
  };

  const handleClearAllData = () => {
    clearAppState();
    setAppState({
      language: appState.language,
      selectedDuration: 25,
      entries: {},
      chatHistory: [],
    });
    handleResetPomodoro();
    handleResetBreath();
  };

  const breathInfo = getBreathPhase(breathActive || breathElapsed > 0 ? breathElapsed : -1);
  const readingStreak = calculateHabitStreak(appState.entries, 'readBook');
  const drawingStreak = calculateHabitStreak(appState.entries, 'drewPicture');
  const averageSocialHours = calculateAverageSocialHours(appState.entries);

  // Per-slide exact visual chrome matching the 15 attached prototype images
  const renderSlide = () => {
    const sharedProps = {
      slideId,
      language,
      onToggleLanguage: handleToggleLanguage,
      onNavigate: navigateTo,
      onNext: goNext,
      onPrev: goPrev,
      entries: appState.entries,
      todayEntry,
      onClearAllData: handleClearAllData,
    };

    switch (slideId) {
      case 'home':
        return (
          <SlideShell
            {...sharedProps}
            bgClassName="bg-slide-lavender"
            navTheme="dark-on-light"
            navAlign="start"
            badgeText={t.badges.brand}
            badgeStyle="dark-right"
            arrowVariant="dark"
            arrowPosition="right"
          >
            <HomeSlide language={language} onStart={() => navigateTo('quiz')} />
          </SlideShell>
        );

      case 'about':
        return (
          <SlideShell
            {...sharedProps}
            bgClassName="bg-slide-slate"
            navTheme="light-on-dark"
            navAlign="start"
            badgeText={t.badges.brand}
            badgeStyle="light-right"
            arrowVariant="teal"
            arrowPosition="right"
          >
            <AboutSlide language={language} />
          </SlideShell>
        );

      case 'quiz':
        return (
          <SlideShell
            {...sharedProps}
            bgClassName="bg-slide-lavender-soft"
            navTheme="dark-on-light"
            navAlign="end"
            badgeText={t.badges.brand}
            badgeStyle="light-left"
            arrowVariant="dark"
            arrowPosition="right"
          >
            <QuizSlide
              language={language}
              answers={todayEntry.quiz}
              onChangeAnswer={handleQuizAnswer}
            />
          </SlideShell>
        );

      case 'reading':
        return (
          <SlideShell
            {...sharedProps}
            bgClassName="bg-slide-lavender"
            navTheme="dark-on-light"
            navAlign="end"
            badgeText={t.badges.brand}
            badgeStyle="dark-left"
            arrowVariant="dark"
            arrowPosition="right"
          >
            <HabitSlide
              language={language}
              type="reading"
              value={todayEntry.readBook}
              streak={readingStreak}
              onSelect={(val) =>
                updateTodayEntry((entry) => ({ ...entry, readBook: val }))
              }
            />
          </SlideShell>
        );

      case 'drawing':
        return (
          <SlideShell
            {...sharedProps}
            bgClassName="bg-slide-lavender"
            navTheme="dark-on-light"
            navAlign="end"
            badgeText={t.badges.brand}
            badgeStyle="dark-left"
            arrowVariant="dark"
            arrowPosition="right"
          >
            <HabitSlide
              language={language}
              type="drawing"
              value={todayEntry.drewPicture}
              streak={drawingStreak}
              onSelect={(val) =>
                updateTodayEntry((entry) => ({ ...entry, drewPicture: val }))
              }
            />
          </SlideShell>
        );

      case 'timer-setup':
        return (
          <SlideShell
            {...sharedProps}
            bgClassName="bg-slide-lavender"
            navTheme="light-on-dark"
            navAlign="in-block"
            badgeText={t.badges.focusTime}
            badgeStyle="dark-left"
            arrowVariant="dark"
            arrowPosition="left"
          >
            <TimerSetupSlide
              language={language}
              selectedDuration={appState.selectedDuration}
              onSelectDuration={handleSelectDuration}
              onStartTimer={handleStartFromSetup}
            />
          </SlideShell>
        );

      case 'pomodoro':
        return (
          <SlideShell
            {...sharedProps}
            bgClassName="bg-slide-teal"
            navTheme="light-on-dark"
            navAlign="end"
            badgeText={t.badges.focusTime}
            badgeStyle="light-left"
            arrowVariant="light"
            arrowPosition="right"
          >
            <PomodoroSlide
              language={language}
              secondsLeft={secondsLeft}
              selectedDuration={appState.selectedDuration}
              isRunning={timerRunning}
              isCompleted={timerCompleted}
              onToggleRun={handleTogglePomodoro}
              onReset={handleResetPomodoro}
              onCompleteNow={handleCompletePomodoroNow}
              onBackToSetup={() => navigateTo('timer-setup')}
            />
          </SlideShell>
        );

      case 'breathing':
        return (
          <SlideShell
            {...sharedProps}
            bgClassName="bg-slide-calm-blue"
            navTheme="light-on-dark"
            navAlign="end"
            badgeText={t.badges.breathing}
            badgeStyle="light-left"
            arrowVariant="light"
            arrowPosition="right"
          >
            <BreathingSlide
              language={language}
              isActive={breathActive}
              phase={breathInfo.phase}
              secondsInPhase={breathInfo.secondsInPhase}
              phaseDuration={breathInfo.phaseDuration}
              todayCycles={todayEntry.breathingCycles}
              onToggle={handleToggleBreath}
              onReset={handleResetBreath}
            />
          </SlideShell>
        );

      case 'relax-1':
      case 'relax-2':
      case 'relax-3':
        return (
          <SlideShell
            {...sharedProps}
            bgClassName="bg-[#3d6073]"
            navTheme="light-on-scenic"
            navAlign="end"
            badgeText={t.badges.relaxTime}
            badgeStyle="light-left"
            arrowVariant="light"
            arrowPosition="right"
            scenicBackgroundUrl={RELAX_IMAGES[slideId]}
          >
            <RelaxationSlide
              language={language}
              sceneId={slideId}
              audioMix={audioMix}
              onChangeAudio={handleAudioChange}
              onMuteAll={handleMuteAll}
              onSelectScene={(scene) => navigateTo(scene)}
            />
          </SlideShell>
        );

      case 'educate':
        return (
          <SlideShell
            {...sharedProps}
            bgClassName="bg-slide-lavender-soft"
            navTheme="dark-on-light"
            navAlign="end"
            badgeText={t.badges.educate}
            badgeStyle="dark-left"
            arrowVariant="dark"
            arrowPosition="right"
          >
            <EducateSlide language={language} />
          </SlideShell>
        );

      case 'tracking':
        return (
          <SlideShell
            {...sharedProps}
            bgClassName="bg-slide-lavender-soft"
            navTheme="dark-on-light"
            navAlign="end"
            badgeText={t.badges.tracking}
            badgeStyle="dark-left"
            arrowVariant="light"
            arrowPosition="right"
          >
            <TrackingSlide
              language={language}
              selectedHours={todayEntry.socialHours}
              averageHours={averageSocialHours}
              onSelectHours={(hours) =>
                updateTodayEntry((entry) => ({ ...entry, socialHours: hours }))
              }
            />
          </SlideShell>
        );

      case 'domibot':
        return (
          <SlideShell
            {...sharedProps}
            bgClassName="bg-slide-calm-blue"
            navTheme="light-on-dark"
            navAlign="end"
            badgeText={t.badges.brand}
            badgeStyle="light-left"
            arrowVariant="light"
            arrowPosition="right"
          >
            <DomibotSlide
              language={language}
              messages={appState.chatHistory}
              isSending={isSendingChat}
              onSendMessage={handleSendChat}
              onClearChat={handleClearChat}
            />
          </SlideShell>
        );

      case 'contact':
        return (
          <SlideShell
            {...sharedProps}
            bgClassName="bg-slide-slate"
            navTheme="light-on-dark"
            navAlign="end"
            badgeText={t.badges.brand}
            badgeStyle="light-left"
            arrowVariant="light"
            arrowPosition="right"
          >
            <ContactSlide language={language} />
          </SlideShell>
        );
    }
  };

  return <div data-slide={slideId}>{renderSlide()}</div>;
}
