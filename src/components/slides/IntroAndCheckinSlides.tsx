import React, { useState } from 'react';
import {
  Check,
  ChevronRight,
  ExternalLink,
  RotateCcw,
  Sparkles,
  BookOpen,
  Palette,
  Droplets,
  Footprints,
  Moon,
  Heart,
  Clock,
  LayoutGrid,
  Smile,
  Wind,
  BatteryLow,
  AlertCircle,
  CloudRain,
  ArrowUpRight,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  CustomHabit,
  DailyEntry,
  HabitKey,
  HobbyKey,
  Language,
  MoodKey,
  PageId,
  PersonalityCode,
  QuizAnswerValue,
  SportKey,
} from '../../types';
import {
  ALL_HOBBY_KEYS,
  ALL_SPORT_KEYS,
  CONTENT,
  DEVELOPER_LINKS,
  PERSONALITY_CHART_IMAGE,
  PERSONALITY_GROUPS,
  PERSONALITY_TEST_URL,
} from '../../i18n/content';
import {
  ALL_HABIT_KEYS,
  calculateHabitStreak,
  countCompletedHabits,
  evaluateQuiz,
} from '../../utils/wellness';
import { ConcentricArcs, SingleArcRing } from '../DecorativeArcs';

/* =====================================================================
 * 1. HOME PAGE (Exact lavender-white + arcs + compact Omar Ahmed credit)
 * ===================================================================== */
interface HomeSlideProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

export const HomeSlide: React.FC<HomeSlideProps> = ({ language, onNavigate }) => {
  const t = CONTENT[language];
  const isRtl = language === 'ar';

  return (
    <div dir="ltr" className="relative flex-1 w-full flex flex-col justify-between overflow-hidden min-h-[calc(100vh-44px)]">
      <ConcentricArcs
        className="absolute -top-28 -right-32 sm:-right-24 w-[480px] sm:w-[680px] md:w-[760px] h-[480px] sm:h-[680px] md:h-[760px]"
        strokeColor="#7b8799"
        opacity={0.28}
      />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-14 pt-28 sm:pt-32 pb-8 flex-1 flex flex-col justify-center">
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className={`max-w-2xl ${isRtl ? 'ml-auto text-right' : 'mr-auto text-left'}`}
        >
          <h1 className="font-display text-6xl sm:text-7xl md:text-[6.2rem] font-extrabold tracking-tight text-[#3d5753] leading-[1.05] mb-5 sm:mb-7">
            {t.home.title}
          </h1>

          <p className="text-lg sm:text-2xl leading-[1.8] text-[#556463] font-normal max-w-xl">
            {t.home.descriptionPrefix}
            <strong className="font-bold text-[#35534e]">{t.home.descriptionBold}</strong>
            {t.home.descriptionSuffix}
          </p>

          <p className="mt-4 text-sm sm:text-base italic text-[#5e7370]">{t.home.quote}</p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5 justify-start">
            <button
              type="button"
              onClick={() => onNavigate('features')}
              className="inline-flex items-center gap-2 rounded-full bg-[#35534e] hover:bg-[#29413d] text-white px-7 py-3.5 text-base font-bold shadow-md transition-all cursor-pointer"
            >
              <span>{t.home.primaryCta}</span>
              <ChevronRight className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="inline-flex items-center gap-2 rounded-full bg-white/85 hover:bg-white text-[#35534e] border border-[#35534e]/20 px-6 py-3.5 text-base font-bold shadow-xs transition-all cursor-pointer"
            >
              <span>{t.home.secondaryCta}</span>
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
            {t.home.quickHighlights.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => onNavigate(item.target)}
                className="group rounded-2xl bg-white/70 hover:bg-white px-4 py-3 text-start transition-all shadow-xs hover:shadow-sm cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-extrabold text-[#35534e]">
                    {item.title}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#0d7c8b] opacity-70 group-hover:opacity-100 shrink-0" aria-hidden="true" />
                </div>
                <p className="text-xs text-[#60726f] mt-0.5 leading-snug">{item.subtitle}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom dark slate-green block faithful to prototype */}
      <div className="relative z-10 w-full flex items-end justify-between px-4 sm:px-14 pt-2">
        <div
          aria-hidden="true"
          className="rounded-t-[26px] bg-[#35534e] h-14 sm:h-16 w-48 sm:w-80 shadow-md"
        />

        <button
          type="button"
          onClick={() => onNavigate('features')}
          aria-label={t.home.primaryCta}
          className="hidden sm:flex mb-4 h-14 w-14 rounded-full bg-[#35534e] hover:bg-[#29413d] text-white items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer shrink-0"
        >
          <ChevronRight className="h-7 w-7 stroke-[2.8]" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

/* =====================================================================
 * 2. ABOUT PAGE (Exact dark slate + glowing teal circle + Omar Ahmed credit)
 * ===================================================================== */
export const AboutSlide: React.FC<{ language: Language }> = ({ language }) => {
  const t = CONTENT[language];
  const isRtl = language === 'ar';

  return (
    <div dir="ltr" className="relative flex-1 w-full overflow-hidden flex items-center min-h-[calc(100vh-44px)]">
      <div
        aria-hidden="true"
        className="circle-teal-gradient pointer-events-none absolute -right-44 sm:-right-36 top-1/2 -translate-y-1/2 h-[520px] w-[520px] sm:h-[720px] sm:w-[720px] rounded-full opacity-90"
      />
      <SingleArcRing
        className="absolute -right-24 -top-24 h-[380px] w-[380px]"
        strokeColor="#cbe2dc"
        opacity={0.35}
      />

      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 sm:px-14 pt-28 pb-16">
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className={`lg:col-span-7 space-y-6 ${isRtl ? 'text-right' : 'text-left'}`}>
            <div className="space-y-2">
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold text-white leading-tight">
                {t.about.title}
              </h1>
              <p className="font-display text-xl sm:text-2xl tracking-[0.22em] font-semibold text-white/80 uppercase">
                {t.about.subtitle}
              </p>
            </div>

            <p className="text-lg sm:text-2xl leading-[1.8] text-white max-w-2xl">
              <span className="font-display font-bold">{t.about.teamPrefix}</span>
              {t.about.teamText}
            </p>

            <div className="pt-2 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#bfe6dc]">
                {t.about.membersTitle}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2.5 text-base sm:text-lg text-white">
                {t.about.members.map((name) => (
                  <div key={name} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#9ce2c4] shrink-0" aria-hidden="true" />
                    <span className="font-medium">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 rounded-3xl bg-[#243c38]/88 backdrop-blur-md border border-white/25 p-6 sm:p-7 text-white space-y-5 shadow-2xl">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#b8e0d6]">
                {t.about.developerCardTitle}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                {t.credits.developerName}
              </h2>
            </div>

            <div className="border-t border-white/15 pt-4 flex flex-wrap items-center gap-3">
              <a
                href={DEVELOPER_LINKS.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white text-[#35534e] hover:bg-[#e9f5f2] px-5 py-2.5 text-sm font-bold transition-colors"
              >
                <span>{t.credits.linkedInLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={DEVELOPER_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 px-5 py-2.5 text-sm font-bold transition-colors"
              >
                <span>{t.credits.githubLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

/* =====================================================================
 * 3. SELF-CHECK QUIZ (10 questions + 16Personalities + Sports + Hobbies)
 * ===================================================================== */
interface QuizSlideProps {
  language: Language;
  answers: Record<string, QuizAnswerValue>;
  personalityType: PersonalityCode | null;
  selectedSports: SportKey[];
  selectedHobbies: HobbyKey[];
  onAnswer: (questionId: string, value: QuizAnswerValue) => void;
  onSelectPersonality: (code: PersonalityCode | null) => void;
  onToggleSport: (sport: SportKey) => void;
  onToggleHobby: (hobby: HobbyKey) => void;
  onReset: () => void;
  onNavigate: (page: PageId) => void;
}

export const QuizSlide: React.FC<QuizSlideProps> = ({
  language,
  answers,
  personalityType,
  selectedSports,
  selectedHobbies,
  onAnswer,
  onSelectPersonality,
  onToggleSport,
  onToggleHobby,
  onReset,
  onNavigate,
}) => {
  const t = CONTENT[language];
  const isRtl = language === 'ar';
  const summary = evaluateQuiz(answers, {
    selectedSports,
    selectedHobbies,
    personalityType,
  });

  return (
    <div dir="ltr" className="relative flex-1 w-full overflow-hidden">
      <ConcentricArcs
        className="absolute -top-24 -right-28 w-[520px] h-[520px]"
        strokeColor="#7b8799"
        opacity={0.22}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-0 left-0 h-full w-[41%] rounded-r-[48%] bg-[radial-gradient(circle_at_30%_50%,#219aaa_0%,#0d7c8b_65%,#0a6875_100%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-14 pt-6 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Sticky Monitor + Live Result Summary */}
        <div className="lg:col-span-5 flex flex-col items-center gap-6 lg:sticky lg:top-24">
          <div className="w-full max-w-[380px]">
            <div className="rounded-t-[26px] border-[10px] border-[#0e1618] bg-[#0e1618] shadow-2xl overflow-hidden">
              <div className="h-3 w-12 mx-auto rounded-full bg-white/10 mb-1.5" aria-hidden="true" />
              <div className="aspect-[6/5] w-full overflow-hidden rounded-lg bg-[#dde3e8]">
                <img
                  src="/assets/quiz-team.jpg"
                  alt="Domino Effect student team"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
            <div className="mx-auto h-8 w-24 bg-gradient-to-b from-[#cfd6dc] to-[#b5bec7]" />
            <div className="mx-auto h-2.5 w-44 rounded-full bg-[#aeb8c1] shadow-md" />
          </div>

          {(summary.answeredCount > 0 || personalityType || selectedSports.length > 0 || selectedHobbies.length > 0) && (
            <div
              dir={isRtl ? 'rtl' : 'ltr'}
              className="w-full max-w-[390px] rounded-3xl bg-white/95 text-[#324a46] p-5 shadow-lg space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-[#61716e]">{t.quiz.resultTitle}</p>
                  <p className="font-display text-3xl font-extrabold text-[#0d7c8b] tabular-nums">
                    {summary.answeredCount > 0 ? `${summary.scorePercent}%` : t.pageLabels.features}
                  </p>
                </div>
                <Sparkles className="h-7 w-7 text-[#0d7c8b] shrink-0" aria-hidden="true" />
              </div>

              {summary.level && (
                <p className="text-sm leading-relaxed text-[#4f615e]">
                  {t.quiz.levels[summary.level]}
                </p>
              )}

              {personalityType && (
                <div className="rounded-2xl bg-[#f1f5fb] p-3 text-xs leading-relaxed text-[#35534e]">
                  <p className="font-extrabold">
                    {personalityType} · {t.quiz.personalityTips[personalityType].label}
                  </p>
                  <p className="mt-1">{t.quiz.personalityTips[personalityType].tip}</p>
                </div>
              )}

              {summary.recommendedPages.length > 0 && (
                <div className="border-t border-[#35534e]/10 pt-3 space-y-2">
                  <p className="text-xs font-bold text-[#35534e]">{t.quiz.recommendedTitle}</p>
                  <div className="flex flex-wrap gap-2">
                    {summary.recommendedPages.map((pid) => (
                      <button
                        key={pid}
                        type="button"
                        onClick={() => onNavigate(pid)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#0d7c8b] hover:bg-[#096470] text-white px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer"
                      >
                        <span>{t.pageLabels[pid]}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Scrollable Self-Check Flow */}
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className={`lg:col-span-7 space-y-8 ${isRtl ? 'text-right' : 'text-left'}`}
        >
          <div className="space-y-2">
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#35534e] leading-[1.12]">
              <span className="block">{t.quiz.titleLine1}</span>
              <span className="block">{t.quiz.titleLine2}</span>
            </h1>
            <p className="text-base sm:text-lg text-[#566764] max-w-xl">{t.quiz.subtitle}</p>
          </div>

          <div className="flex items-center justify-between gap-4 border-b border-[#35534e]/12 pb-3">
            <p className="text-sm font-bold text-[#35534e] tabular-nums">
              {t.quiz.progressLabel} {summary.answeredCount}/{summary.totalQuestions}
            </p>
            {(summary.answeredCount > 0 || personalityType || selectedSports.length > 0 || selectedHobbies.length > 0) && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5d6e6b] hover:text-[#35534e] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.quiz.resetQuiz}</span>
              </button>
            )}
          </div>

          {/* 10 Core Well-Being Questions */}
          <div className="space-y-3.5">
            {t.quiz.questions.map((item, idx) => {
              const selected = answers[item.id];
              return (
                <article key={item.id} className="rounded-2xl bg-white/88 p-5 shadow-xs space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="font-display text-sm font-extrabold text-[#0d7c8b] tabular-nums mt-0.5">
                      {idx + 1}.
                    </span>
                    <div className="space-y-0.5">
                      <h2 className="text-base sm:text-lg font-bold text-[#324a46] leading-snug">
                        {item.question}
                      </h2>
                      <p className="text-xs text-[#647572]">{item.hint}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2.5 ps-6">
                    {(['yes', 'sometimes', 'no'] as QuizAnswerValue[]).map((val) => {
                      const active = selected === val;
                      const label =
                        val === 'yes' ? t.quiz.yes : val === 'sometimes' ? t.quiz.sometimes : t.quiz.no;
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => onAnswer(item.id, val)}
                          className={`rounded-full px-5 py-2 text-sm font-bold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#0d7c8b] text-white shadow-sm'
                              : 'bg-[#eef0fb] text-[#35534e] hover:bg-[#dfe4f8]'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Optional 16Personalities Section with exact user-attached chart + external test link */}
          <section className="rounded-3xl bg-white/90 p-6 shadow-sm space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-extrabold text-[#35534e]">
                  {t.quiz.personalitySectionTitle}
                </h2>
                <p className="text-sm text-[#5c6d6a]">{t.quiz.personalityOptionalNote}</p>
              </div>
              {personalityType && (
                <button
                  type="button"
                  onClick={() => onSelectPersonality(null)}
                  className="text-xs font-bold text-[#0d7c8b] underline underline-offset-4 cursor-pointer"
                >
                  {t.quiz.personalityClear}
                </button>
              )}
            </div>

            <div className="rounded-2xl overflow-hidden bg-[#f8f9fc] border border-[#35534e]/10 p-2">
              <img
                src={PERSONALITY_CHART_IMAGE}
                alt="16Personalities overview chart"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain rounded-xl"
              />
            </div>

            <div className="space-y-4">
              {PERSONALITY_GROUPS.map(({ groupKey, codes }) => (
                <div key={groupKey} className="space-y-2">
                  <p className="text-xs font-bold text-[#5a6c69]">
                    {t.quiz.personalityGroups[groupKey]}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {codes.map((code) => {
                      const active = personalityType === code;
                      return (
                        <button
                          key={code}
                          type="button"
                          onClick={() => onSelectPersonality(active ? null : code)}
                          className={`rounded-xl px-3 py-2 text-start transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#35534e] text-white shadow-sm'
                              : 'bg-[#f0f2fc] text-[#35534e] hover:bg-[#e1e6f8]'
                          }`}
                        >
                          <span className="block font-display text-sm font-extrabold">{code}</span>
                          <span className={`block text-[11px] ${active ? 'text-white/80' : 'text-[#5b6d6a]'}`}>
                            {t.quiz.personalityTips[code].label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#35534e]/10 text-sm">
              <span className="text-[#566764]">{t.quiz.personalityCtaText}</span>
              <a
                href={PERSONALITY_TEST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#0d7c8b] hover:underline"
              >
                <span>{t.quiz.personalityCtaLink}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* Optional Sports Picker */}
          <section className="rounded-3xl bg-white/90 p-6 shadow-sm space-y-4">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-extrabold text-[#35534e]">
                {t.quiz.sportsTitle}
              </h2>
              <p className="text-sm text-[#5c6d6a]">{t.quiz.sportsSubtitle}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {ALL_SPORT_KEYS.map((sk) => {
                const active = selectedSports.includes(sk);
                return (
                  <button
                    key={sk}
                    type="button"
                    onClick={() => onToggleSport(sk)}
                    className={`rounded-full px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#2d7b6b] text-white'
                        : 'bg-[#eef3f1] text-[#35534e] hover:bg-[#dfe9e6]'
                    }`}
                  >
                    {t.sportsLabels[sk]}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Optional Hobbies Picker */}
          <section className="rounded-3xl bg-white/90 p-6 shadow-sm space-y-4">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-extrabold text-[#35534e]">
                {t.quiz.hobbiesTitle}
              </h2>
              <p className="text-sm text-[#5c6d6a]">{t.quiz.hobbiesSubtitle}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {ALL_HOBBY_KEYS.map((hk) => {
                const active = selectedHobbies.includes(hk);
                return (
                  <button
                    key={hk}
                    type="button"
                    onClick={() => onToggleHobby(hk)}
                    className={`rounded-full px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#6b6285] text-white'
                        : 'bg-[#f1eff7] text-[#35534e] hover:bg-[#e4e0ef]'
                    }`}
                  >
                    {t.hobbiesLabels[hk]}
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

/* =====================================================================
 * 4. DAILY HABITS (8 built-in + custom habits + quotes + mood + mini note)
 * ===================================================================== */
const HABIT_ICONS: Record<HabitKey, React.ComponentType<{ className?: string }>> = {
  readBook: BookOpen,
  drewPicture: Palette,
  drankWater: Droplets,
  walkedStretch: Footprints,
  screenBreak: Moon,
  gratitudeNote: Heart,
  sleepOnTime: Clock,
  tidyDesk: LayoutGrid,
};

const MOOD_META: Record<MoodKey, React.ComponentType<{ className?: string }>> = {
  calm: Wind,
  happy: Smile,
  tired: BatteryLow,
  stressed: AlertCircle,
  anxious: CloudRain,
};

interface HabitsSlideProps {
  language: Language;
  todayEntry: DailyEntry;
  entries: Record<string, DailyEntry>;
  customHabits: CustomHabit[];
  onToggleHabit: (habit: HabitKey) => void;
  onAddCustomHabit: (title: string) => void;
  onToggleCustomHabit: (id: string) => void;
  onDeleteCustomHabit: (id: string) => void;
  onSelectMood: (mood: MoodKey) => void;
  onJournalChange: (text: string) => void;
}

export const HabitsSlide: React.FC<HabitsSlideProps> = ({
  language,
  todayEntry,
  entries,
  customHabits,
  onToggleHabit,
  onAddCustomHabit,
  onToggleCustomHabit,
  onDeleteCustomHabit,
  onSelectMood,
  onJournalChange,
}) => {
  const t = CONTENT[language];
  const isRtl = language === 'ar';
  const [expandedQuote, setExpandedQuote] = useState<HabitKey | null>('readBook');
  const [newHabitTitle, setNewHabitTitle] = useState('');

  const doneCount = countCompletedHabits(todayEntry);
  const totalCount = ALL_HABIT_KEYS.length + customHabits.length;
  const progressPct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const handleAddHabit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newHabitTitle.trim();
    if (!trimmed) return;
    onAddCustomHabit(trimmed);
    setNewHabitTitle('');
  };

  return (
    <div dir="ltr" className="relative flex-1 w-full overflow-hidden">
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="relative z-10 max-w-6xl mx-auto px-6 sm:px-14 pt-6 pb-16 space-y-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              {t.habits.title}
            </h1>
            <p className="text-base sm:text-lg text-white/85">{t.habits.subtitle}</p>
            <p className="text-sm italic text-[#cdeae2]">{t.habits.quote}</p>
          </div>
          <div className="rounded-2xl bg-white/14 backdrop-blur-xs border border-white/20 px-5 py-3 text-white min-w-[170px]">
            <p className="text-xs text-white/80">{t.habits.completedToday}</p>
            <div className="flex items-baseline justify-between gap-4 mt-0.5">
              <span className="font-display text-2xl font-extrabold tabular-nums">
                {doneCount}/{totalCount}
              </span>
              <span className="text-xs font-bold text-[#c7efe5] tabular-nums">{progressPct}%</span>
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#9ce0cc] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* 8 Built-In Habits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.habits.items.map((item) => {
            const Icon = HABIT_ICONS[item.key];
            const isDone = todayEntry.habits?.[item.key] === true;
            const streak = calculateHabitStreak(entries, item.key);
            const hasQuote = Boolean(item.quote);
            const quoteOpen = expandedQuote === item.key;

            return (
              <article
                key={item.key}
                className={`rounded-3xl p-5 flex flex-col justify-between gap-4 transition-all ${
                  isDone
                    ? 'bg-white text-[#324a46] shadow-lg'
                    : 'bg-white/12 text-white border border-white/18 backdrop-blur-xs'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`h-9 w-9 rounded-2xl flex items-center justify-center shrink-0 ${
                        isDone ? 'bg-[#35534e] text-white' : 'bg-white/15 text-white'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <span
                      className={`text-[11px] font-bold tabular-nums ${
                        isDone ? 'text-[#0d7c8b]' : 'text-white/80'
                      }`}
                    >
                      {t.habits.streakLabel}: {streak} {t.habits.daysUnit}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h2 className="font-display text-base font-extrabold leading-snug">
                      {item.title}
                    </h2>
                    <p className={`text-xs leading-relaxed ${isDone ? 'text-[#5b6d6a]' : 'text-white/80'}`}>
                      {item.description}
                    </p>
                  </div>

                  {hasQuote && (
                    <div className="pt-1">
                      {quoteOpen ? (
                        <blockquote
                          className={`text-xs italic leading-relaxed border-s-2 ps-2.5 ${
                            isDone ? 'border-[#0d7c8b] text-[#35534e]' : 'border-white/50 text-white/90'
                          }`}
                        >
                          {item.quote}
                        </blockquote>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setExpandedQuote(item.key)}
                          className={`text-xs font-bold underline underline-offset-4 cursor-pointer ${
                            isDone ? 'text-[#0d7c8b]' : 'text-[#c8f0e6]'
                          }`}
                        >
                          {language === 'ar' ? 'اقرأ الاقتباس' : 'Read quote'}
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onToggleHabit(item.key)}
                  className={`w-full inline-flex items-center justify-center gap-1.5 rounded-full py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    isDone
                      ? 'bg-[#35534e] text-white hover:bg-[#29413d]'
                      : 'bg-white text-[#35534e] hover:bg-[#edf5f3]'
                  }`}
                >
                  {isDone && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{isDone ? t.habits.doneLabel : t.habits.undoLabel}</span>
                </button>
              </article>
            );
          })}
        </div>

        {/* Custom Personal Habits */}
        <section className="rounded-3xl bg-white/12 border border-white/18 backdrop-blur-xs p-6 text-white space-y-4">
          <h2 className="font-display text-xl font-extrabold">{t.habits.customTitle}</h2>
          <form onSubmit={handleAddHabit} className="flex flex-wrap sm:flex-nowrap gap-2.5">
            <input
              type="text"
              value={newHabitTitle}
              onChange={(e) => setNewHabitTitle(e.target.value)}
              placeholder={t.habits.customPlaceholder}
              className="flex-1 min-w-0 rounded-full bg-white/95 text-[#324a46] placeholder:text-[#748481] px-5 py-2.5 text-sm focus:outline-2 focus:outline-[#9ce0cc]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0d7c8b] hover:bg-[#096470] text-white px-5 py-2.5 text-sm font-bold cursor-pointer shrink-0"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{t.habits.addHabit}</span>
            </button>
          </form>

          {customHabits.length === 0 ? (
            <p className="text-sm text-white/75">{t.habits.noCustom}</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {customHabits.map((ch) => {
                const isDone = todayEntry.customHabitsDone?.[ch.id] === true;
                return (
                  <div
                    key={ch.id}
                    className={`flex items-center justify-between gap-2 rounded-2xl px-4 py-3 ${
                      isDone ? 'bg-white text-[#35534e]' : 'bg-white/10 text-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onToggleCustomHabit(ch.id)}
                      className="flex items-center gap-2.5 min-w-0 flex-1 text-start cursor-pointer"
                    >
                      <span
                        className={`h-5 w-5 rounded-md border flex items-center justify-center shrink-0 ${
                          isDone ? 'bg-[#35534e] border-[#35534e] text-white' : 'border-white/55'
                        }`}
                      >
                        {isDone && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <span className={`text-sm font-bold truncate ${isDone ? 'line-through opacity-75' : ''}`}>
                        {ch.title}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteCustomHabit(ch.id)}
                      aria-label="Delete habit"
                      className={`p-1 cursor-pointer ${isDone ? 'text-[#5b6d6a] hover:text-[#35534e]' : 'text-white/65 hover:text-white'}`}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Mood Check-in + Quick Daily Note */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <section className="lg:col-span-5 rounded-3xl bg-white/12 border border-white/18 backdrop-blur-xs p-6 text-white space-y-4">
            <h2 className="font-display text-xl font-extrabold">{t.habits.moodTitle}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {(Object.keys(MOOD_META) as MoodKey[]).map((mKey) => {
                const Icon = MOOD_META[mKey];
                const active = todayEntry.mood === mKey;
                return (
                  <button
                    key={mKey}
                    type="button"
                    onClick={() => onSelectMood(mKey)}
                    className={`flex items-center gap-2 rounded-2xl px-3.5 py-3 text-sm font-bold transition-all cursor-pointer ${
                      active ? 'bg-white text-[#35534e] shadow-md' : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.habits.moods[mKey]}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="lg:col-span-7 rounded-3xl bg-white/12 border border-white/18 backdrop-blur-xs p-6 text-white space-y-3">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl font-extrabold">{t.habits.journalTitle}</h2>
              {todayEntry.journalNote.trim().length > 0 && (
                <span className="text-xs font-medium text-[#b9e6da]">{t.habits.journalSaved}</span>
              )}
            </div>
            <textarea
              value={todayEntry.journalNote}
              onChange={(e) => onJournalChange(e.target.value)}
              rows={3}
              placeholder={t.habits.journalPlaceholder}
              className="w-full rounded-2xl bg-white/95 text-[#324a46] placeholder:text-[#748481] p-4 text-sm sm:text-base leading-relaxed focus:outline-2 focus:outline-[#8fd6c7]"
            />
          </section>
        </div>
      </div>
    </div>
  );
};
