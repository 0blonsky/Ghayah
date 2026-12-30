import React, { useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Check,
  Plus,
  Trash2,
  Volume2,
  VolumeX,
  Music,
  SlidersHorizontal,
  X,
  CloudRain,
  Wind,
  Waves,
  Sparkles,
  Clock,
} from 'lucide-react';
import {
  AudioMixState,
  BreathingPatternId,
  FocusTask,
  Language,
  RelaxSceneId,
  TimerMode,
  TimerTechnique,
} from '../../types';
import { CONTENT, RELAX_SCENES } from '../../i18n/content';
import { BREATHING_PATTERNS, formatCountdown, getBreathPhase } from '../../utils/wellness';
import { BreathingProfileArt } from '../DecorativeArcs';

/* =====================================================================
 * 1. FOCUS TIMER (4 Techniques: Pomodoro, Deep 52/17, Ultradian 90/20, Stopwatch Flow)
 * ===================================================================== */
interface TimerViewProps {
  language: Language;
  technique: TimerTechnique;
  mode: TimerMode;
  durationMinutes: number;
  displaySeconds: number;
  isRunning: boolean;
  justCompleted: boolean;
  tasks: FocusTask[];
  quickSound: 'off' | 'rain' | 'whiteNoise';
  onChangeTechnique: (tech: TimerTechnique) => void;
  onChangeMode: (mode: TimerMode) => void;
  onChangeDuration: (minutes: number) => void;
  onStartPause: () => void;
  onReset: () => void;
  onCompleteNow: () => void;
  onChangeQuickSound: (sound: 'off' | 'rain' | 'whiteNoise') => void;
  onAddTask: (text: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onClearDoneTasks: () => void;
}

export const TimerView: React.FC<TimerViewProps> = ({
  language,
  technique,
  mode,
  durationMinutes,
  displaySeconds,
  isRunning,
  justCompleted,
  tasks,
  quickSound,
  onChangeTechnique,
  onChangeMode,
  onChangeDuration,
  onStartPause,
  onReset,
  onCompleteNow,
  onChangeQuickSound,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onClearDoneTasks,
}) => {
  const t = CONTENT[language];
  const isRtl = language === 'ar';
  const [newTaskText, setNewTaskText] = useState('');

  const isStopwatch = technique === 'stopwatch' && mode === 'focus';
  const { display } = formatCountdown(displaySeconds);
  const presets =
    mode === 'focus'
      ? technique === 'pomodoro'
        ? [25, 35, 45]
        : technique === 'deep-52'
        ? [45, 52, 60]
        : [75, 90, 105]
      : mode === 'short-break'
      ? [5, 10, 17]
      : [15, 20, 30];

  const hasDoneTasks = tasks.some((item) => item.done);

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newTaskText.trim();
    if (!cleaned) return;
    onAddTask(cleaned);
    setNewTaskText('');
  };

  return (
    <div dir="ltr" className="relative flex-1 w-full overflow-hidden flex items-center">
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="relative z-10 max-w-6xl w-full mx-auto px-6 sm:px-14 pt-6 pb-16 space-y-8"
      >
        {/* 4 Timer Technique Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {(['pomodoro', 'deep-52', 'ultradian-90', 'stopwatch'] as TimerTechnique[]).map((tech) => {
            const active = technique === tech;
            return (
              <button
                key={tech}
                type="button"
                onClick={() => onChangeTechnique(tech)}
                className={`rounded-2xl p-3.5 text-start transition-all cursor-pointer ${
                  active
                    ? 'bg-white text-[#0d7c8b] shadow-lg'
                    : 'bg-white/14 text-white hover:bg-white/22 border border-white/15'
                }`}
              >
                <p className="font-display text-sm sm:text-base font-extrabold leading-tight">
                  {t.timer.techniques[tech].name}
                </p>
                <p className={`text-[11px] mt-1 leading-snug ${active ? 'text-[#4c676b]' : 'text-white/80'}`}>
                  {t.timer.techniques[tech].detail}
                </p>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Primary Timer Column */}
          <section className="lg:col-span-7 flex flex-col items-center text-center text-white space-y-5">
            <div className="inline-flex flex-wrap justify-center gap-1.5 rounded-full bg-white/15 p-1.5 backdrop-blur-xs">
              {(['focus', 'short-break', 'long-break'] as TimerMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => onChangeMode(m)}
                  className={`rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    mode === m ? 'bg-white text-[#0d7c8b] shadow-sm' : 'text-white/90 hover:bg-white/15'
                  }`}
                >
                  {t.timer.modes[m]}
                </button>
              ))}
            </div>

            <div className="space-y-1">
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-wide leading-none">
                {mode === 'focus' ? t.timer.techniques[technique].name : t.timer.modes[mode]}
              </h1>
              <p className="text-base sm:text-xl text-white/85 font-medium">
                {isStopwatch ? t.timer.elapsed : t.timer.remaining}
              </p>
            </div>

            <div
              aria-live="polite"
              className="font-display text-7xl sm:text-8xl md:text-[6.8rem] font-extrabold tabular-nums tracking-tight leading-none"
            >
              {display}
            </div>

            {!isStopwatch && (
              <div className="w-full max-w-md space-y-3">
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  {presets.map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => onChangeDuration(mins)}
                      className={`rounded-full px-4 py-1.5 text-sm font-bold transition-colors cursor-pointer tabular-nums ${
                        durationMinutes === mins
                          ? 'bg-white text-[#0d7c8b] shadow-sm'
                          : 'bg-white/14 text-white hover:bg-white/24'
                      }`}
                    >
                      {mins} {t.timer.minutesUnit}
                    </button>
                  ))}
                </div>

                {mode === 'focus' && (
                  <div className="flex items-center gap-3 px-2 text-xs sm:text-sm text-white/90">
                    <span className="whitespace-nowrap">{t.timer.customMinutesLabel}</span>
                    <input
                      type="range"
                      min={10}
                      max={120}
                      step={5}
                      value={durationMinutes}
                      aria-label={t.timer.customMinutesLabel}
                      onChange={(e) => onChangeDuration(Number(e.target.value))}
                      className="flex-1 accent-white cursor-pointer"
                    />
                    <span className="font-bold tabular-nums whitespace-nowrap shrink-0">
                      {durationMinutes} {t.timer.minutesUnit}
                    </span>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={onStartPause}
                className="inline-flex items-center gap-2 rounded-full bg-white text-[#0d7c8b] hover:bg-[#edf9fa] px-8 py-3.5 text-base font-extrabold shadow-lg transition-transform hover:scale-[1.02] cursor-pointer"
              >
                {isRunning ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                <span>
                  {isRunning
                    ? t.timer.pause
                    : (isStopwatch && displaySeconds > 0) ||
                      (!isStopwatch && displaySeconds < durationMinutes * 60 && displaySeconds > 0)
                    ? t.timer.resume
                    : t.timer.start}
                </span>
              </button>

              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white px-5 py-3.5 text-sm font-bold cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{t.timer.reset}</span>
              </button>

              {mode === 'focus' && (
                <button
                  type="button"
                  onClick={onCompleteNow}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white px-5 py-3.5 text-sm font-bold cursor-pointer"
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>{t.timer.completeNow}</span>
                </button>
              )}
            </div>

            {justCompleted && (
              <p className="rounded-2xl bg-white/95 text-[#0d7c8b] px-5 py-2.5 text-sm font-bold shadow-md">
                {t.timer.completedMessage}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs sm:text-sm">
              <span className="text-white/80 me-1">{t.timer.quickSoundLabel}:</span>
              {(
                [
                  { id: 'off', label: t.timer.soundOff },
                  { id: 'rain', label: t.timer.rainShort },
                  { id: 'whiteNoise', label: t.timer.whiteNoiseShort },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeQuickSound(opt.id)}
                  className={`rounded-full px-3.5 py-1.5 font-bold transition-colors cursor-pointer ${
                    quickSound === opt.id
                      ? 'bg-white text-[#0d7c8b]'
                      : 'bg-white/14 text-white hover:bg-white/25'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <p className="text-xs sm:text-sm text-white/80 max-w-md">{t.timer.floatingHint}</p>
            <p className="text-sm italic text-white/90">{t.timer.quote}</p>
          </section>

          {/* Session Tasks Panel */}
          <aside className="lg:col-span-5 rounded-3xl bg-white/14 backdrop-blur-md border border-white/20 p-6 text-white space-y-5 shadow-xl">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl font-extrabold">{t.timer.tasksTitle}</h2>
              {hasDoneTasks && (
                <button
                  type="button"
                  onClick={onClearDoneTasks}
                  className="text-xs font-bold text-[#d4f5f8] hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  {t.timer.clearDone}
                </button>
              )}
            </div>

            <form onSubmit={handleTaskSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
                placeholder={t.timer.tasksPlaceholder}
                className="flex-1 min-w-0 rounded-full bg-white/95 text-[#324a46] placeholder:text-[#6e7f7c] px-4 py-2.5 text-sm focus:outline-2 focus:outline-white"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-full bg-[#35534e] hover:bg-[#29413d] text-white px-4 py-2.5 text-sm font-bold shrink-0 cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>{t.timer.addTask}</span>
              </button>
            </form>

            {tasks.length === 0 ? (
              <p className="text-sm text-white/75 leading-relaxed py-4 text-center">
                {t.timer.noTasks}
              </p>
            ) : (
              <ul className="space-y-2 max-h-72 overflow-y-auto pe-1">
                {tasks.map((task) => (
                  <li key={task.id} className="flex items-center gap-3 rounded-2xl bg-white/12 px-3.5 py-2.5">
                    <button
                      type="button"
                      onClick={() => onToggleTask(task.id)}
                      aria-label={task.text}
                      className={`h-5 w-5 rounded-md border flex items-center justify-center shrink-0 cursor-pointer ${
                        task.done ? 'bg-white border-white text-[#0d7c8b]' : 'border-white/55 hover:border-white'
                      }`}
                    >
                      {task.done && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                    </button>
                    <span className={`flex-1 min-w-0 text-sm break-words ${task.done ? 'line-through opacity-60' : 'font-medium'}`}>
                      {task.text}
                    </span>
                    <button
                      type="button"
                      onClick={() => onDeleteTask(task.id)}
                      aria-label="Delete task"
                      className="p-1 text-white/65 hover:text-white cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
};

/* =====================================================================
 * 2. BREATHING EXERCISES (Exact slate-blue + line-art profile + quote)
 * ===================================================================== */
interface BreathingSlideProps {
  language: Language;
  patternId: BreathingPatternId;
  targetCycles: number;
  elapsedSeconds: number;
  isRunning: boolean;
  isCompleted: boolean;
  cyclesToday: number;
  onChangePattern: (pattern: BreathingPatternId) => void;
  onChangeTarget: (cycles: number) => void;
  onToggleRun: () => void;
  onReset: () => void;
}

export const BreathingSlide: React.FC<BreathingSlideProps> = ({
  language,
  patternId,
  targetCycles,
  elapsedSeconds,
  isRunning,
  isCompleted,
  cyclesToday,
  onChangePattern,
  onChangeTarget,
  onToggleRun,
  onReset,
}) => {
  const t = CONTENT[language];
  const isRtl = language === 'ar';

  const info = getBreathPhase(isRunning || elapsedSeconds > 0 ? elapsedSeconds : -1, patternId);
  const cfg = BREATHING_PATTERNS[patternId];

  const phaseLabel = isCompleted
    ? t.breathing.finished
    : info.phase === 'inhale'
    ? t.breathing.inhale
    : info.phase === 'hold'
    ? t.breathing.hold
    : info.phase === 'exhale'
    ? t.breathing.exhale
    : t.breathing.ready;

  const remainingInPhase =
    info.phase === 'idle' ? cfg.inhale : Math.max(1, info.phaseDuration - info.secondsInPhase);

  return (
    <div dir="ltr" className="relative flex-1 w-full overflow-hidden flex items-center">
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="relative z-10 max-w-5xl w-full mx-auto px-6 sm:px-14 pt-6 pb-16 flex flex-col items-center text-center text-white space-y-6"
      >
        <div className="space-y-2 max-w-xl">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
            {t.breathing.title}
          </h1>
          <p className="text-sm sm:text-base text-white/85">{t.breathing.subtitle}</p>
          <p className="text-xs sm:text-sm italic text-white/80">{t.breathing.quote}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-2xl">
          {(['calm-446', 'box-4444', 'sleep-478'] as BreathingPatternId[]).map((pid) => {
            const active = patternId === pid;
            return (
              <button
                key={pid}
                type="button"
                onClick={() => onChangePattern(pid)}
                className={`rounded-2xl px-4 py-3 text-start transition-all cursor-pointer ${
                  active ? 'bg-white text-[#3c5666] shadow-lg' : 'bg-white/12 text-white hover:bg-white/20 border border-white/15'
                }`}
              >
                <p className="font-display text-sm sm:text-base font-extrabold">
                  {t.breathing.patterns[pid].name}
                </p>
                <p className={`text-xs mt-0.5 leading-snug ${active ? 'text-[#546d7d]' : 'text-white/75'}`}>
                  {t.breathing.patterns[pid].detail}
                </p>
              </button>
            );
          })}
        </div>

        <BreathingProfileArt phase={info.phase} isActive={isRunning} />

        <div className="space-y-1">
          <p className="font-display text-2xl sm:text-3xl font-extrabold">{phaseLabel}</p>
          <p className="text-sm text-white/85 tabular-nums">
            {isRunning ? `${remainingInPhase}s · ` : ''}
            {Math.min(info.cycleCount, targetCycles)}/{targetCycles} · {t.breathing.cyclesLabel}:{' '}
            {cyclesToday}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm">
          <span className="text-white/80 me-1">{t.breathing.targetLabel}:</span>
          {[3, 5, 10].map((goal) => (
            <button
              key={goal}
              type="button"
              onClick={() => onChangeTarget(goal)}
              className={`rounded-full px-4 py-1.5 font-bold tabular-nums cursor-pointer ${
                targetCycles === goal ? 'bg-white text-[#3c5666]' : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              {goal}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 pt-1">
          <button
            type="button"
            onClick={onToggleRun}
            className="inline-flex items-center gap-2 rounded-full bg-white text-[#3c5666] hover:bg-[#edf3f7] px-8 py-3.5 text-base font-extrabold shadow-lg cursor-pointer"
          >
            {isRunning ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            <span>{isRunning ? t.breathing.pause : t.breathing.start}</span>
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white px-5 py-3.5 text-sm font-bold cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{t.breathing.reset}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/* =====================================================================
 * 3. RELAXATION SCENES (7 landscapes + compact scrollable side thumbnail strip!)
 * ===================================================================== */
interface RelaxationSlideProps {
  language: Language;
  scene: RelaxSceneId;
  audioMix: AudioMixState;
  sleepSecondsLeft: number | null;
  sleepDurationMinutes: number | null;
  onSelectScene: (scene: RelaxSceneId) => void;
  onUpdateAudio: (partial: Partial<AudioMixState>) => void;
  onApplyPreset: (preset: 'rainStudy' | 'whiteNoise' | 'forest' | 'chopinEvening') => void;
  onMuteAll: () => void;
  onSetSleepTimer: (minutes: number | null) => void;
}

export const RelaxationSlide: React.FC<RelaxationSlideProps> = ({
  language,
  scene,
  audioMix,
  sleepSecondsLeft,
  sleepDurationMinutes,
  onSelectScene,
  onUpdateAudio,
  onApplyPreset,
  onMuteAll,
  onSetSleepTimer,
}) => {
  const t = CONTENT[language];
  const isRtl = language === 'ar';
  const [drawerOpen, setDrawerOpen] = useState(false);

  const anySoundActive =
    audioMix.rain > 0 ||
    audioMix.wind > 0 ||
    audioMix.stream > 0 ||
    audioMix.whiteNoise > 0 ||
    (audioMix.musicPlaying && audioMix.music > 0);

  return (
    <div dir="ltr" className="relative flex-1 w-full flex flex-col justify-end p-5 sm:p-8">
      {/* Compact scrollable thumbnail strip on the right edge showing actual photos! */}
      <aside
        aria-label={t.relax.scenesAria}
        className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-2 max-h-[58vh] overflow-y-auto rounded-2xl bg-black/35 backdrop-blur-md p-2 border border-white/20 shadow-xl"
      >
        {RELAX_SCENES.map((item) => {
          const active = scene === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectScene(item.id)}
              aria-label={t.relax.sceneAlts[item.id]}
              className={`relative shrink-0 h-11 w-16 sm:h-12 sm:w-[74px] rounded-xl overflow-hidden transition-all cursor-pointer ${
                active
                  ? 'ring-2 ring-white scale-105 shadow-md'
                  : 'opacity-75 hover:opacity-100'
              }`}
            >
              <img
                src={item.src}
                alt={t.relax.sceneAlts[item.id]}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </button>
          );
        })}
      </aside>

      {/* Clean Bottom Action Row */}
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="relative z-20 flex flex-wrap items-end justify-end gap-4 w-full pr-0 sm:pr-24"
      >
        {scene === 'relax-3' && (
          <div className="hidden sm:block text-end text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]">
            <p className="font-serif italic text-base leading-tight">{t.relax.chopinTitle}</p>
            <p className="font-serif text-xs opacity-90">{t.relax.chopinComposer}</p>
          </div>
        )}

        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-full bg-[#182933]/80 hover:bg-[#101c24]/92 text-white border border-white/25 backdrop-blur-md px-5 py-2.5 text-sm font-bold shadow-lg cursor-pointer"
        >
          {drawerOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{drawerOpen ? t.relax.hideControls : t.relax.soundControls}</span>
          {anySoundActive && !drawerOpen && (
            <span className="h-2 w-2 rounded-full bg-[#8be6c2]" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Expandable Audio Mixer Drawer */}
      {drawerOpen && (
        <aside
          dir={isRtl ? 'rtl' : 'ltr'}
          className="fixed bottom-20 right-4 left-4 sm:left-auto sm:right-28 z-40 w-auto sm:w-[360px] rounded-3xl bg-[#182933]/92 backdrop-blur-xl text-white border border-white/20 p-5 shadow-2xl space-y-4 max-h-[70vh] overflow-y-auto"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-extrabold">{t.relax.soundControls}</h2>
            <button
              type="button"
              onClick={onMuteAll}
              className="inline-flex items-center gap-1 rounded-full bg-white/12 hover:bg-white/22 px-3 py-1 text-xs font-bold cursor-pointer"
            >
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.relax.muteAll}</span>
            </button>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-white/70">{t.relax.presetsTitle}</p>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: 'rainStudy', label: t.relax.presets.rainStudy },
                  { id: 'whiteNoise', label: t.relax.presets.whiteNoise },
                  { id: 'forest', label: t.relax.presets.forest },
                  { id: 'chopinEvening', label: t.relax.presets.chopinEvening },
                ] as const
              ).map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onApplyPreset(preset.id)}
                  className="rounded-xl bg-white/12 hover:bg-white/22 px-3 py-2 text-xs font-bold text-start transition-colors cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 border-t border-white/15 pt-3">
            {[
              { key: 'rain' as const, label: t.relax.rain, Icon: CloudRain },
              { key: 'wind' as const, label: t.relax.wind, Icon: Wind },
              { key: 'stream' as const, label: t.relax.stream, Icon: Waves },
              { key: 'whiteNoise' as const, label: t.relax.whiteNoise, Icon: Sparkles },
            ].map(({ key, label, Icon }) => (
              <label key={key} className="block space-y-1">
                <span className="flex items-center justify-between text-xs font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <Icon className="h-3.5 w-3.5 text-[#9ee0d0]" aria-hidden="true" />
                    {label}
                  </span>
                  <span className="tabular-nums text-white/75">{Math.round(audioMix[key] * 100)}%</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={audioMix[key]}
                  onChange={(e) => onUpdateAudio({ [key]: Number(e.target.value) })}
                  className="w-full accent-[#8be6c2] cursor-pointer"
                />
              </label>
            ))}

            <div className="pt-2 border-t border-white/15 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                  <Music className="h-3.5 w-3.5 text-[#9ee0d0]" aria-hidden="true" />
                  <span>{t.relax.chopinTitle}</span>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateAudio({
                      musicPlaying: !audioMix.musicPlaying,
                      music: audioMix.music === 0 ? 0.55 : audioMix.music,
                    })
                  }
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${
                    audioMix.musicPlaying ? 'bg-[#8be6c2] text-[#182933]' : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  {audioMix.musicPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  <span>{audioMix.musicPlaying ? t.timer.pause : t.timer.start}</span>
                </button>
              </div>
              <div className="flex items-center gap-2">
                <Volume2 className="h-3.5 w-3.5 text-white/70 shrink-0" aria-hidden="true" />
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={audioMix.music}
                  aria-label={t.relax.music}
                  onChange={(e) => onUpdateAudio({ music: Number(e.target.value) })}
                  className="w-full accent-[#8be6c2] cursor-pointer"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-white/15 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-bold">
                  <Clock className="h-3.5 w-3.5 text-[#9ee0d0]" aria-hidden="true" />
                  <span>{t.relax.sleepTimerLabel}</span>
                </span>
                {sleepSecondsLeft !== null && (
                  <span className="tabular-nums font-bold text-[#9ee0d0]">
                    {formatCountdown(sleepSecondsLeft).display}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[null, 10, 20, 30].map((mins) => {
                  const active = sleepDurationMinutes === mins;
                  return (
                    <button
                      key={mins ?? 'off'}
                      type="button"
                      onClick={() => onSetSleepTimer(mins)}
                      className={`rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${
                        active ? 'bg-white text-[#182933]' : 'bg-white/12 text-white hover:bg-white/22'
                      }`}
                    >
                      {mins === null ? t.relax.sleepOff : `${mins}${t.relax.minSuffix}`}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
};
