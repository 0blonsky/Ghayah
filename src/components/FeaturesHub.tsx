import React, { useState } from 'react';
import { RotateCcw, ArrowUpRight } from 'lucide-react';
import { DailyEntry, Language, PageId } from '../types';
import { CONTENT, FEATURE_PAGES } from '../i18n/content';
import { ALL_HABIT_KEYS, calculateTotals, countCompletedHabits } from '../utils/wellness';
import { ConcentricArcs } from './DecorativeArcs';
import { FEATURE_ICONS } from './AppShell';

interface FeaturesHubProps {
  language: Language;
  entries: Record<string, DailyEntry>;
  todayEntry: DailyEntry;
  readArticlesCount: number;
  journalCount: number;
  customHabitsCount: number;
  onNavigate: (page: PageId) => void;
  onClearAllData: () => void;
}

const ACCENT_MAP: Record<Exclude<PageId, 'home' | 'about' | 'features'>, string> = {
  quiz: 'bg-[#0d7c8b] text-white',
  habits: 'bg-[#35534e] text-white',
  timer: 'bg-[#0e8592] text-white',
  breathing: 'bg-[#5b788b] text-white',
  relax: 'bg-[#467d57] text-white',
  journal: 'bg-[#6b6285] text-white',
  notes: 'bg-[#8d6d4b] text-white',
  sports: 'bg-[#2d7b6b] text-white',
  educate: 'bg-[#35534e] text-white',
  tracking: 'bg-[#0d7c8b] text-white',
};

export const FeaturesHub: React.FC<FeaturesHubProps> = ({
  language,
  entries,
  todayEntry,
  readArticlesCount,
  journalCount,
  customHabitsCount,
  onNavigate,
  onClearAllData,
}) => {
  const [confirmClear, setConfirmClear] = useState(false);
  const t = CONTENT[language];
  const isRtl = language === 'ar';

  const totals = calculateTotals(entries);
  const habitsDone = countCompletedHabits(todayEntry);
  const totalHabitsTarget = ALL_HABIT_KEYS.length + customHabitsCount;

  return (
    <div dir="ltr" className="relative flex-1 w-full overflow-hidden">
      <ConcentricArcs
        className="absolute -top-36 -right-28 w-[520px] sm:w-[680px] h-[520px] sm:h-[680px]"
        strokeColor="#7b8799"
        opacity={0.22}
      />

      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="relative z-10 max-w-7xl mx-auto px-6 sm:px-14 pt-28 pb-16 flex flex-col gap-9"
      >
        <div className="max-w-2xl space-y-2">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#35534e] leading-tight">
            {t.featuresHub.title}
          </h1>
          <p className="text-base sm:text-xl text-[#50605d] leading-relaxed">
            {t.featuresHub.subtitle}
          </p>
        </div>

        {/* Live Browser-Saved Progress Strip */}
        <section className="rounded-3xl bg-white/80 backdrop-blur-xs p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-base sm:text-lg font-bold text-[#35534e]">
              {t.featuresHub.summaryTitle}
            </h2>
            {!confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5d6e6b] hover:text-[#35534e] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.featuresHub.resetData}</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClearAllData();
                    setConfirmClear(false);
                  }}
                  className="px-3 py-1 rounded-lg bg-[#35534e] text-white text-xs font-bold cursor-pointer"
                >
                  {t.featuresHub.confirmReset}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-3 py-1 rounded-lg bg-[#e8ebfb] text-[#35534e] text-xs font-medium cursor-pointer"
                >
                  {t.featuresHub.cancel}
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pt-1">
            <div>
              <p className="text-xs text-[#61716e]">{t.featuresHub.sessionsLabel}</p>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0d7c8b] tabular-nums">
                {totals.totalSessions}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#61716e]">{t.featuresHub.minutesLabel}</p>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0d7c8b] tabular-nums">
                {totals.totalMinutes}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#61716e]">{t.featuresHub.habitsTodayLabel}</p>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#35534e] tabular-nums">
                {habitsDone}/{totalHabitsTarget}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#61716e]">{t.featuresHub.sportLabel}</p>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#2d7b6b] tabular-nums">
                {totals.totalSportMinutes}
                <span className="text-sm font-bold ms-0.5">{t.featuresHub.minUnit}</span>
              </p>
            </div>
            <div>
              <p className="text-xs text-[#61716e]">{t.featuresHub.journalLabel}</p>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#6b6285] tabular-nums">
                {journalCount}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#61716e]">{t.featuresHub.articlesReadLabel}</p>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#5b788b] tabular-nums">
                {readArticlesCount}/{t.educate.articles.length}
              </p>
            </div>
          </div>
        </section>

        {/* All 10 Feature Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {FEATURE_PAGES.map((fid) => {
            const Icon = FEATURE_ICONS[fid];
            return (
              <button
                key={fid}
                type="button"
                onClick={() => onNavigate(fid)}
                className="group h-full flex flex-col justify-between gap-4 text-start rounded-3xl bg-white/88 hover:bg-white p-5 shadow-sm hover:shadow-lg transition-all duration-150 cursor-pointer"
              >
                <div className="space-y-3.5">
                  <div className={`h-10 w-10 rounded-2xl flex items-center justify-center ${ACCENT_MAP[fid]}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-extrabold text-[#35534e]">
                      {t.pageLabels[fid]}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#576865]">
                      {t.featureDescriptions[fid]}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0d7c8b] group-hover:translate-x-0.5 transition-transform">
                  <span>{t.featuresHub.openTool}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </section>
      </div>
    </div>
  );
};
