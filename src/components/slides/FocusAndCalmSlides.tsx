import React, { useState } from 'react';
import { Play, Pause, RotateCcw, CheckCircle2, Volume2, VolumeX, SlidersHorizontal, X } from 'lucide-react';
import { AudioMixState, Language } from '../../types';
import { CONTENT } from '../../i18n/content';
import { BreathPhase, formatCountdown } from '../../utils/wellness';
import { BreathingProfileArt, ConcentricArcs } from '../DecorativeArcs';

interface TimerSetupProps {
  language: Language;
  selectedDuration: 25 | 35 | 45;
  onSelectDuration: (min: 25 | 35 | 45) => void;
  onStartTimer: () => void;
}

export const TimerSetupSlide: React.FC<TimerSetupProps> = ({
  language,
  selectedDuration,
  onSelectDuration,
  onStartTimer,
}) => {
  const t = CONTENT[language];
  const isRtl = language === 'ar';
  const durations: Array<25 | 35 | 45> = [25, 35, 45];

  return (
    <div dir="ltr" className="relative flex-1 w-full min-h-[calc(100vh-1px)] flex items-center">
      {/* Dark slate-green top-right rounded bar behind nav links matching prototype */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute top-0 right-0 w-[50%] max-w-[660px] h-28 bg-[#35534e] rounded-bl-[24px]"
      />

      {/* Giant right concentric hairline arcs framing the giant Start button */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-14 pt-28 pb-28 grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
        {/* Left side: Title, 25 / 35 / 45 selector, Quote */}
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className={`lg:col-span-6 flex flex-col gap-6 sm:gap-8 items-start ${
            isRtl ? 'text-right sm:pl-12' : 'text-left'
          }`}
        >
          <h1 className="font-display text-6xl sm:text-7xl md:text-[90px] font-extrabold text-[#35534e] leading-none">
            {t.timerSetup.title}
          </h1>

          <div
            dir="ltr"
            role="radiogroup"
            aria-label={t.timerSetup.title}
            className="flex items-center gap-8 sm:gap-12"
          >
            {durations.map((min) => {
              const active = selectedDuration === min;
              return (
                <button
                  key={min}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onSelectDuration(min)}
                  className={`min-h-[56px] font-display tabular-nums transition-all cursor-pointer ${
                    active
                      ? 'text-5xl sm:text-6xl font-extrabold text-[#35534e] scale-105'
                      : 'text-4xl sm:text-5xl font-medium text-[#4a625e]/75 hover:text-[#35534e]'
                  }`}
                >
                  {min}
                </button>
              );
            })}
          </div>

          <p className="text-lg sm:text-2xl text-[#50605d] font-medium">
            {t.timerSetup.quote}
          </p>
        </div>

        {/* Right side: Concentric rings centering giant Start / أبدأ button */}
        <div className="lg:col-span-6 relative flex items-center justify-center min-h-[300px] sm:min-h-[420px]">
          <ConcentricArcs
            className="absolute w-[340px] sm:w-[560px] h-[340px] sm:h-[560px]"
            strokeColor="#7b8799"
            opacity={0.3}
          />
          <button
            type="button"
            onClick={onStartTimer}
            className="relative z-10 font-display text-6xl sm:text-7xl md:text-[84px] font-extrabold text-[#35534e] hover:text-[#0d7c8b] transition-transform duration-150 hover:scale-105 active:scale-95 cursor-pointer px-8 py-4 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#35534e]"
          >
            {t.timerSetup.start}
          </button>
        </div>
      </div>
    </div>
  );
};

interface PomodoroProps {
  language: Language;
  secondsLeft: number;
  selectedDuration: 25 | 35 | 45;
  isRunning: boolean;
  isCompleted: boolean;
  onToggleRun: () => void;
  onReset: () => void;
  onCompleteNow: () => void;
  onBackToSetup: () => void;
}

export const PomodoroSlide: React.FC<PomodoroProps> = ({
  language,
  secondsLeft,
  selectedDuration,
  isRunning,
  isCompleted,
  onToggleRun,
  onReset,
  onCompleteNow,
  onBackToSetup,
}) => {
  const t = CONTENT[language];
  const formatted = formatCountdown(secondsLeft);
  const showShortMinutes = !isRunning && !isCompleted && secondsLeft === selectedDuration * 60;

  return (
    <div className="relative flex-1 w-full min-h-[calc(100vh-1px)] flex flex-col items-center justify-center px-6 pt-28 pb-28 text-center">
      <div className="flex flex-col items-center gap-4 sm:gap-6 max-w-3xl">
        <h1 className="font-display text-5xl sm:text-7xl md:text-[88px] font-extrabold tracking-wide text-white leading-none">
          {t.pomodoro.title}
        </h1>

        <p className="font-display text-3xl sm:text-5xl font-normal text-white/95 mt-1">
          {t.pomodoro.remaining}
        </p>

        {/* Live countdown display */}
        <div
          dir="ltr"
          aria-live="polite"
          className="font-display text-7xl sm:text-8xl md:text-[106px] font-extrabold text-white tabular-nums leading-none my-2"
        >
          {showShortMinutes ? formatted.minutes : formatted.display}
        </div>

        <p className="text-lg sm:text-xl text-white/88 font-medium max-w-xl">
          {isCompleted ? t.pomodoro.completedMessage : t.pomodoro.quote}
        </p>

        {/* Subtle blended interactive timer controls */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onToggleRun}
            className="min-h-[46px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#0d7c8b] font-display font-bold text-base shadow-md hover:bg-white/95 active:scale-95 transition-all cursor-pointer"
          >
            {isRunning ? (
              <>
                <Pause className="h-4 w-4" aria-hidden="true" />
                <span>{t.pomodoro.pause}</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>{isCompleted || secondsLeft < selectedDuration * 60 ? t.pomodoro.resume : t.pomodoro.start}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onReset}
            className="min-h-[46px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/15 text-white font-display font-semibold text-sm border border-white/30 hover:bg-white/25 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{t.pomodoro.reset}</span>
          </button>

          {!isCompleted && (
            <button
              type="button"
              onClick={onCompleteNow}
              className="min-h-[46px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 text-white/90 font-display font-medium text-sm border border-white/20 hover:bg-white/20 transition-colors cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>{t.pomodoro.completeNow}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onBackToSetup}
            className="min-h-[46px] px-4 py-2 text-sm text-white/80 hover:text-white underline-offset-4 hover:underline cursor-pointer"
          >
            {t.pomodoro.backToSetup}
          </button>
        </div>
      </div>
    </div>
  );
};

interface BreathingProps {
  language: Language;
  isActive: boolean;
  phase: BreathPhase;
  secondsInPhase: number;
  phaseDuration: number;
  todayCycles: number;
  onToggle: () => void;
  onReset: () => void;
}

export const BreathingSlide: React.FC<BreathingProps> = ({
  language,
  isActive,
  phase,
  secondsInPhase,
  phaseDuration,
  todayCycles,
  onToggle,
  onReset,
}) => {
  const t = CONTENT[language];
  const phaseLabel =
    !isActive || phase === 'idle'
      ? t.breathing.ready
      : phase === 'inhale'
      ? t.breathing.inhale
      : phase === 'hold'
      ? t.breathing.hold
      : t.breathing.exhale;

  const countdownSec = isActive && phase !== 'idle' ? Math.max(1, phaseDuration - Math.floor(secondsInPhase)) : null;

  return (
    <div className="relative flex-1 w-full min-h-[calc(100vh-1px)] flex flex-col items-center justify-center px-6 pt-28 pb-28 text-center">
      <div className="flex flex-col items-center gap-6">
        <h1 className="font-display text-5xl sm:text-7xl font-normal text-white leading-tight">
          {t.breathing.title}
        </h1>

        <BreathingProfileArt phase={phase} isActive={isActive} />

        <div className="flex flex-col items-center gap-2 min-h-[56px]">
          <p className="font-display text-2xl sm:text-3xl font-bold text-white" aria-live="polite">
            {phaseLabel}
            {countdownSec !== null ? ` (${countdownSec})` : ''}
          </p>
          <p className="text-sm text-white/75 tabular-nums">
            {t.breathing.cyclesLabel}: {todayCycles}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggle}
            className="min-h-[46px] inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-white text-[#4b6778] font-display font-bold text-base shadow-md hover:bg-white/95 active:scale-95 transition-all cursor-pointer"
          >
            {isActive ? (
              <>
                <Pause className="h-4 w-4" aria-hidden="true" />
                <span>{t.breathing.pause}</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>{t.breathing.start}</span>
              </>
            )}
          </button>

          {isActive && (
            <button
              type="button"
              onClick={onReset}
              className="min-h-[46px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/15 text-white font-display font-semibold text-sm border border-white/30 hover:bg-white/25 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{t.breathing.reset}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface RelaxationProps {
  language: Language;
  sceneId: 'relax-1' | 'relax-2' | 'relax-3';
  audioMix: AudioMixState;
  onChangeAudio: (next: Partial<AudioMixState>) => void;
  onMuteAll: () => void;
  onSelectScene: (scene: 'relax-1' | 'relax-2' | 'relax-3') => void;
}

export const RelaxationSlide: React.FC<RelaxationProps> = ({
  language,
  sceneId,
  audioMix,
  onChangeAudio,
  onMuteAll,
  onSelectScene,
}) => {
  const t = CONTENT[language];
  const [panelOpen, setPanelOpen] = useState(false);

  const anySoundPlaying =
    audioMix.rain > 0 ||
    audioMix.wind > 0 ||
    audioMix.stream > 0 ||
    audioMix.whiteNoise > 0 ||
    (audioMix.musicPlaying && audioMix.music > 0);

  const scenes: Array<'relax-1' | 'relax-2' | 'relax-3'> = ['relax-1', 'relax-2', 'relax-3'];

  const sliders: Array<{ key: 'rain' | 'wind' | 'stream' | 'whiteNoise'; label: string }> = [
    { key: 'rain', label: t.relax.rain },
    { key: 'wind', label: t.relax.wind },
    { key: 'stream', label: t.relax.stream },
    { key: 'whiteNoise', label: t.relax.whiteNoise },
  ];

  return (
    <div className="relative flex-1 w-full min-h-[calc(100vh-1px)] pointer-events-none">
      {/* Compact floating ambient sound + white noise + Chopin music control */}
      <div className="pointer-events-auto fixed sm:absolute bottom-7 left-20 sm:left-24 z-30 flex flex-col items-start gap-3">
        {panelOpen && (
          <div className="w-[290px] sm:w-[320px] rounded-2xl bg-[#1d343d]/82 text-white backdrop-blur-md p-5 shadow-2xl border border-white/15 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold">{t.relax.soundControls}</h2>
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                aria-label={t.relax.hideControls}
                className="h-8 w-8 rounded-full flex items-center justify-center hover:bg-white/15 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Ambient sounds & White Noise sliders */}
            <div className="space-y-3">
              {sliders.map((item) => (
                <label key={item.key} className="block space-y-1">
                  <div className="flex items-center justify-between text-xs text-white/90">
                    <span>{item.label}</span>
                    <span className="tabular-nums opacity-75">
                      {Math.round(audioMix[item.key] * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={audioMix[item.key]}
                    onChange={(e) =>
                      onChangeAudio({ [item.key]: parseFloat(e.target.value) })
                    }
                    className="w-full accent-[#8ecae6] cursor-pointer"
                  />
                </label>
              ))}
            </div>

            {/* Optional Chopin Ballade no.1 music toggle & volume */}
            <div className="pt-2 border-t border-white/15 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-white">{t.relax.music}</p>
                  <p className="text-[11px] text-white/70">
                    {t.relax.chopinTitle} ({t.relax.chopinComposer})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onChangeAudio({
                      musicPlaying: !audioMix.musicPlaying,
                      music: audioMix.music === 0 ? 0.55 : audioMix.music,
                    })
                  }
                  aria-label={audioMix.musicPlaying ? 'Pause music' : 'Play music'}
                  className="h-9 w-9 rounded-full bg-white text-[#1d343d] flex items-center justify-center shrink-0 hover:bg-white/90 cursor-pointer"
                >
                  {audioMix.musicPlaying ? (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Play className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                aria-label={t.relax.music}
                value={audioMix.music}
                onChange={(e) =>
                  onChangeAudio({ music: parseFloat(e.target.value) })
                }
                className="w-full accent-[#8ecae6] cursor-pointer"
              />
            </div>

            {/* Scene picker + Mute all */}
            <div className="pt-2 border-t border-white/15 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {scenes.map((id, i) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectScene(id)}
                    aria-label={t.relax.sceneNames[id]}
                    className={`h-7 w-7 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      sceneId === id
                        ? 'bg-white text-[#1d343d]'
                        : 'bg-white/15 text-white hover:bg-white/25'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={onMuteAll}
                className="inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-white cursor-pointer"
              >
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.relax.muteAll}</span>
              </button>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPanelOpen((prev) => !prev)}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1d343d]/75 hover:bg-[#1d343d]/90 text-white backdrop-blur-md text-xs sm:text-sm font-display font-bold border border-white/20 shadow-lg cursor-pointer transition-colors"
          >
            {anySoundPlaying ? (
              <Volume2 className="h-4 w-4 text-[#b7e4c7]" aria-hidden="true" />
            ) : (
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{panelOpen ? t.relax.hideControls : t.relax.soundControls}</span>
          </button>

          {anySoundPlaying && !panelOpen && (
            <button
              type="button"
              onClick={onMuteAll}
              aria-label={t.relax.muteAll}
              className="h-11 w-11 rounded-full bg-[#1d343d]/70 hover:bg-[#1d343d]/90 text-white backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg cursor-pointer"
            >
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
