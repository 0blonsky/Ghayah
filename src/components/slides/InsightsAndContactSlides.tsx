import React, { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { DailyEntry, Language } from '../../types';
import { CONTENT } from '../../i18n/content';
import {
  buildWeeklyChartData,
  calculateAverageSocialHours,
  calculateTotals,
} from '../../utils/wellness';
import { ConcentricArcs } from '../DecorativeArcs';

/* =====================================================================
 * 1. EDUCATE YOURSELF (7 curated guides + 6 REAL verified online links)
 * ===================================================================== */
interface EducateSlideProps {
  language: Language;
  readArticles: string[];
  bookmarkedArticles: string[];
  onToggleRead: (articleId: string) => void;
  onToggleBookmark: (articleId: string) => void;
}

export const EducateSlide: React.FC<EducateSlideProps> = ({
  language,
  readArticles,
  bookmarkedArticles,
  onToggleRead,
  onToggleBookmark,
}) => {
  const t = CONTENT[language];
  const isRtl = language === 'ar';
  const [filterMode, setFilterMode] = useState<'all' | 'saved'>('all');
  const [activeId, setActiveId] = useState<string | null>(null);

  const visibleArticles =
    filterMode === 'saved'
      ? t.educate.articles.filter((a) => bookmarkedArticles.includes(a.id))
      : t.educate.articles;

  const activeArticle = activeId
    ? t.educate.articles.find((a) => a.id === activeId) ?? null
    : null;

  return (
    <div dir="ltr" className="relative flex-1 w-full overflow-hidden">
      <ConcentricArcs
        className="absolute -top-28 -right-28 w-[520px] sm:w-[660px] h-[520px] sm:h-[660px]"
        strokeColor="#7b8799"
        opacity={0.24}
      />

      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="relative z-10 max-w-6xl mx-auto px-6 sm:px-14 pt-6 pb-16 space-y-10"
      >
        {activeArticle ? (
          <article className="max-w-3xl space-y-6">
            <button
              type="button"
              onClick={() => setActiveId(null)}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0d7c8b] hover:underline cursor-pointer"
            >
              <ArrowLeft className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
              <span>{t.educate.backToList}</span>
            </button>

            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-bold text-[#5a6c69]">
                {activeArticle.category} · {activeArticle.readTime}
                {activeArticle.sourceName ? ` · ${activeArticle.sourceName}` : ''}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#35534e] leading-[1.2]">
                {activeArticle.title}
              </h1>
            </div>

            <div className="space-y-5 text-base sm:text-xl leading-[1.9] text-[#4c5e5b]">
              {activeArticle.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="rounded-3xl bg-[#35534e] text-white p-6 space-y-2 shadow-md">
              <p className="text-xs font-bold uppercase tracking-wider text-[#b6e0d6]">
                {t.educate.tryToday}
              </p>
              <p className="text-base sm:text-lg leading-relaxed font-medium">
                {activeArticle.actionTip}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onToggleRead(activeArticle.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                  readArticles.includes(activeArticle.id)
                    ? 'bg-[#0d7c8b] text-white'
                    : 'bg-white text-[#35534e] border border-[#35534e]/20 hover:bg-[#edf5f3]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>
                  {readArticles.includes(activeArticle.id)
                    ? t.educate.markedRead
                    : t.educate.markRead}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onToggleBookmark(activeArticle.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                  bookmarkedArticles.includes(activeArticle.id)
                    ? 'bg-[#35534e] text-white'
                    : 'bg-white text-[#35534e] border border-[#35534e]/20 hover:bg-[#edf5f3]'
                }`}
              >
                <Bookmark className="h-4 w-4" aria-hidden="true" />
                <span>
                  {bookmarkedArticles.includes(activeArticle.id)
                    ? t.educate.bookmarked
                    : t.educate.bookmark}
                </span>
              </button>

              {activeArticle.sourceUrl && (
                <a
                  href={activeArticle.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#eef0fb] hover:bg-[#e1e5f8] text-[#35534e] px-5 py-2.5 text-sm font-bold transition-colors"
                >
                  <span>{t.educate.readOriginal}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ) : (
          <>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#35534e] leading-tight">
                  {t.educate.title}
                </h1>
                <p className="text-base sm:text-lg text-[#566764]">{t.educate.subtitle}</p>
                <p className="text-sm italic text-[#607572]">{t.educate.quote}</p>
              </div>

              <div className="inline-flex rounded-full bg-white/85 p-1 shadow-xs">
                <button
                  type="button"
                  onClick={() => setFilterMode('all')}
                  className={`rounded-full px-4 py-1.5 text-sm font-bold cursor-pointer ${
                    filterMode === 'all' ? 'bg-[#35534e] text-white' : 'text-[#4c5e5b]'
                  }`}
                >
                  {t.educate.allCategories} ({t.educate.articles.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode('saved')}
                  className={`rounded-full px-4 py-1.5 text-sm font-bold cursor-pointer ${
                    filterMode === 'saved' ? 'bg-[#35534e] text-white' : 'text-[#4c5e5b]'
                  }`}
                >
                  {t.educate.bookmarkedFilter} ({bookmarkedArticles.length})
                </button>
              </div>
            </div>

            {visibleArticles.length === 0 ? (
              <div className="rounded-3xl bg-white/80 p-10 text-center text-[#566764] space-y-3">
                <p className="text-lg font-bold">
                  {language === 'ar'
                    ? 'لم تحفظ أي مقال بعد.'
                    : 'You have not saved any articles yet.'}
                </p>
                <button
                  type="button"
                  onClick={() => setFilterMode('all')}
                  className="text-sm font-bold text-[#0d7c8b] underline underline-offset-4 cursor-pointer"
                >
                  {t.educate.backToList}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {visibleArticles.map((article) => {
                  const isRead = readArticles.includes(article.id);
                  const isSaved = bookmarkedArticles.includes(article.id);
                  return (
                    <article
                      key={article.id}
                      className="rounded-3xl bg-white/92 hover:bg-white p-6 flex flex-col justify-between gap-5 shadow-xs hover:shadow-md transition-all"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#60726f]">
                          <span>
                            {article.category} · {article.readTime}
                          </span>
                          {isRead && (
                            <span className="text-[#0d7c8b]">{t.educate.markedRead}</span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveId(article.id)}
                          className="text-start cursor-pointer"
                        >
                          <h2 className="font-display text-xl font-extrabold text-[#35534e] leading-snug hover:text-[#0d7c8b] transition-colors">
                            {article.title}
                          </h2>
                        </button>
                        <p className="text-sm leading-relaxed text-[#576865]">{article.excerpt}</p>
                        {article.sourceName && (
                          <p className="text-xs font-bold text-[#0d7c8b]">{article.sourceName}</p>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#35534e]/10">
                        <button
                          type="button"
                          onClick={() => setActiveId(article.id)}
                          className="text-sm font-bold text-[#0d7c8b] hover:underline cursor-pointer"
                        >
                          {language === 'ar' ? 'اقرأ المقال' : 'Read guide'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleBookmark(article.id)}
                          aria-label={isSaved ? t.educate.bookmarked : t.educate.bookmark}
                          className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                            isSaved
                              ? 'text-[#35534e] bg-[#e2eee9]'
                              : 'text-[#6c7c79] hover:text-[#35534e]'
                          }`}
                        >
                          <Bookmark
                            className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Real Trusted Online Articles Section */}
            <section className="space-y-4 pt-4 border-t border-[#35534e]/12">
              <div className="space-y-1">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#35534e]">
                  {t.educate.externalTitle}
                </h2>
                <p className="text-sm sm:text-base text-[#566764]">{t.educate.externalSubtitle}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {t.educate.externalResources.map((res) => (
                  <a
                    key={res.id}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl bg-white/85 hover:bg-white p-5 flex flex-col justify-between gap-3 shadow-xs hover:shadow-md transition-all"
                  >
                    <div className="space-y-1.5">
                      <p className="text-xs font-bold text-[#0d7c8b]">
                        {res.source} · {res.topic}
                      </p>
                      <h3
                        dir="ltr"
                        className={`font-display text-base font-extrabold text-[#35534e] group-hover:text-[#0d7c8b] leading-snug ${
                          isRtl ? 'text-right' : 'text-left'
                        }`}
                      >
                        {res.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#5c6e6b]">{res.description}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#35534e]">
                      <span>{t.educate.readOriginal}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </a>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
};

/* =====================================================================
 * 2. EXPANDED WEEKLY TRACKING (Phone frame + vertical picker + 6 summary stats + 3-metric chart)
 * ===================================================================== */
interface TrackingSlideProps {
  language: Language;
  todayEntry: DailyEntry;
  entries: Record<string, DailyEntry>;
  socialGoalHours: number;
  journalCount: number;
  onSelectHours: (hours: number) => void;
  onChangeGoal: (goal: number) => void;
}

export const TrackingSlide: React.FC<TrackingSlideProps> = ({
  language,
  todayEntry,
  entries,
  socialGoalHours,
  journalCount,
  onSelectHours,
  onChangeGoal,
}) => {
  const t = CONTENT[language];
  const isRtl = language === 'ar';
  const [chartMetric, setChartMetric] = useState<'all' | 'focus' | 'sport'>('all');

  const avg = calculateAverageSocialHours(entries);
  const totals = calculateTotals(entries);
  const weeklyPoints = buildWeeklyChartData(entries, language);
  const maxSocial = Math.max(5, socialGoalHours, ...weeklyPoints.map((p) => p.socialHours ?? 0));
  const maxFocus = Math.max(60, ...weeklyPoints.map((p) => p.focusMinutes));
  const maxSport = Math.max(45, ...weeklyPoints.map((p) => p.sportMinutes));

  const withinGoal =
    todayEntry.socialHours !== null && todayEntry.socialHours <= socialGoalHours;

  return (
    <div dir="ltr" className="relative flex-1 w-full overflow-hidden">
      <ConcentricArcs
        className="absolute -top-28 -left-28 w-[500px] h-[500px]"
        strokeColor="#7b8799"
        opacity={0.22}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-14 pt-6 pb-16 space-y-10">
        {/* Top Row: Original Tracking Question & Exact Phone Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div
            dir={isRtl ? 'rtl' : 'ltr'}
            className={`lg:col-span-7 space-y-6 ${isRtl ? 'text-right' : 'text-left'}`}
          >
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#35534e] leading-[1.2]">
              <span className="block">{t.tracking.titleLine1}</span>
              <span className="block">{t.tracking.titleLine2}</span>
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
              <div className="sm:col-span-6 flex flex-col items-center sm:items-start gap-2">
                {t.tracking.options.map((label, idx) => {
                  const selected = todayEntry.socialHours === idx;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => onSelectHours(idx)}
                      className={`transition-all cursor-pointer py-1 px-2 text-base sm:text-xl ${
                        selected
                          ? 'font-display font-extrabold text-[#35534e] scale-[1.03]'
                          : 'text-[#6c7c79] hover:text-[#35534e]'
                      }`}
                    >
                      {selected ? `| ${label} |` : label}
                    </button>
                  );
                })}
              </div>

              <div className="sm:col-span-6 space-y-4">
                <div className="rounded-2xl bg-white/88 p-4 shadow-xs space-y-2.5">
                  <p className="text-xs font-bold text-[#5a6c69]">{t.tracking.goalLabel}</p>
                  <div className="flex flex-wrap gap-2">
                    {[1, 2, 3, 4, 5].map((goal) => (
                      <button
                        key={goal}
                        type="button"
                        onClick={() => onChangeGoal(goal)}
                        className={`h-9 w-9 rounded-full text-sm font-bold tabular-nums cursor-pointer ${
                          socialGoalHours === goal
                            ? 'bg-[#35534e] text-white'
                            : 'bg-[#eef0fb] text-[#35534e] hover:bg-[#dfe4f8]'
                        }`}
                      >
                        {goal}
                      </button>
                    ))}
                  </div>
                  {todayEntry.socialHours !== null && (
                    <p
                      className={`text-xs font-bold leading-relaxed ${
                        withinGoal ? 'text-[#0d7c8b]' : 'text-[#8a5534]'
                      }`}
                    >
                      {withinGoal ? t.tracking.withinGoal : t.tracking.overGoal}
                    </p>
                  )}
                </div>

                <div className="rounded-2xl bg-white/80 p-4 space-y-1">
                  <p className="text-xs text-[#61716e]">{t.tracking.weeklyAvg}</p>
                  <p className="font-display text-2xl font-extrabold text-[#35534e] tabular-nums">
                    {avg !== null ? `${avg} ${t.tracking.hoursUnit}` : t.tracking.noData}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex items-end justify-center pt-4">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute bottom-0 inset-x-4 h-[62%] rounded-t-[28px] bg-[#35534e]"
            />
            <div className="relative z-10 w-[250px] sm:w-[285px] rounded-[42px] border-[10px] border-[#0f1314] bg-[#0f1314] shadow-2xl overflow-hidden">
              <div className="h-5 w-28 mx-auto rounded-b-2xl bg-[#0f1314] flex items-center justify-center gap-2">
                <span className="h-1.5 w-10 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
              </div>
              <div className="aspect-[298/500] w-full overflow-hidden rounded-[26px] bg-[#d8e0e4]">
                <img
                  src="/assets/tracking-portrait.jpg"
                  alt="Student portrait"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 6 Weekly Wellness Summary Metrics */}
        <section
          dir={isRtl ? 'rtl' : 'ltr'}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          <div className="rounded-2xl bg-white/88 p-4 shadow-xs">
            <p className="text-xs text-[#61716e]">{t.tracking.summaryFocus}</p>
            <p className="font-display text-2xl font-extrabold text-[#0d7c8b] tabular-nums mt-0.5">
              {totals.totalMinutes}
              <span className="text-sm ms-0.5">{t.tracking.minUnit}</span>
            </p>
          </div>
          <div className="rounded-2xl bg-white/88 p-4 shadow-xs">
            <p className="text-xs text-[#61716e]">{t.tracking.summaryBreath}</p>
            <p className="font-display text-2xl font-extrabold text-[#5b788b] tabular-nums mt-0.5">
              {totals.totalBreathingCycles}
            </p>
          </div>
          <div className="rounded-2xl bg-white/88 p-4 shadow-xs">
            <p className="text-xs text-[#61716e]">{t.tracking.summarySport}</p>
            <p className="font-display text-2xl font-extrabold text-[#2d7b6b] tabular-nums mt-0.5">
              {totals.totalSportMinutes}
              <span className="text-sm ms-0.5">{t.tracking.minUnit}</span>
            </p>
          </div>
          <div className="rounded-2xl bg-white/88 p-4 shadow-xs">
            <p className="text-xs text-[#61716e]">{t.tracking.summaryHabits}</p>
            <p className="font-display text-2xl font-extrabold text-[#35534e] tabular-nums mt-0.5">
              {totals.totalHabitsChecked}
            </p>
          </div>
          <div className="rounded-2xl bg-white/88 p-4 shadow-xs">
            <p className="text-xs text-[#61716e]">{t.tracking.summaryJournal}</p>
            <p className="font-display text-2xl font-extrabold text-[#6b6285] tabular-nums mt-0.5">
              {journalCount}
            </p>
          </div>
          <div className="rounded-2xl bg-white/88 p-4 shadow-xs">
            <p className="text-xs text-[#61716e]">{t.tracking.summaryMood}</p>
            <p className="font-display text-xl font-extrabold text-[#35534e] mt-1">
              {totals.topMood ? t.habits.moods[totals.topMood] : t.tracking.noData}
            </p>
          </div>
        </section>

        {/* Toggleable 7-day SVG Bar Chart */}
        <section
          dir={isRtl ? 'rtl' : 'ltr'}
          className="rounded-3xl bg-white/90 p-6 shadow-sm space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-extrabold text-[#35534e]">
              {t.tracking.chartTitle}
            </h2>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {(
                [
                  { id: 'all', label: `${t.tracking.metricSocial} + ${t.tracking.metricFocus}` },
                  { id: 'focus', label: t.tracking.metricFocus },
                  { id: 'sport', label: t.tracking.metricSport },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setChartMetric(tab.id)}
                  className={`rounded-full px-3.5 py-1.5 font-bold cursor-pointer ${
                    chartMetric === tab.id
                      ? 'bg-[#35534e] text-white'
                      : 'bg-[#eef0fb] text-[#35534e]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div dir="ltr" className="w-full">
            <svg
              viewBox="0 0 420 140"
              className="w-full h-auto"
              role="img"
              aria-label={t.tracking.chartTitle}
            >
              <line x1="12" y1="110" x2="408" y2="110" stroke="#cbd5d3" strokeWidth="1" />
              {weeklyPoints.map((pt, i) => {
                const groupX = 20 + i * 56;
                const socialH =
                  pt.socialHours !== null ? Math.max(4, (pt.socialHours / maxSocial) * 82) : 0;
                const focusH =
                  pt.focusMinutes > 0 ? Math.max(4, (pt.focusMinutes / maxFocus) * 82) : 0;
                const sportH =
                  pt.sportMinutes > 0 ? Math.max(4, (pt.sportMinutes / maxSport) * 82) : 0;

                return (
                  <g key={pt.dateKey}>
                    {chartMetric === 'all' && (
                      <>
                        {socialH > 0 && (
                          <rect x={groupX} y={110 - socialH} width="16" height={socialH} rx="4" fill="#35534e" />
                        )}
                        {focusH > 0 && (
                          <rect x={groupX + 20} y={110 - focusH} width="16" height={focusH} rx="4" fill="#0d7c8b" />
                        )}
                        {socialH === 0 && focusH === 0 && (
                          <rect x={groupX + 8} y={106} width="20" height="4" rx="2" fill="#dce2e7" />
                        )}
                      </>
                    )}
                    {chartMetric === 'focus' && (
                      <rect
                        x={groupX + 8}
                        y={110 - (focusH || 4)}
                        width="20"
                        height={focusH || 4}
                        rx="5"
                        fill={focusH > 0 ? '#0d7c8b' : '#dce2e7'}
                      />
                    )}
                    {chartMetric === 'sport' && (
                      <rect
                        x={groupX + 8}
                        y={110 - (sportH || 4)}
                        width="20"
                        height={sportH || 4}
                        rx="5"
                        fill={sportH > 0 ? '#2d7b6b' : '#dce2e7'}
                      />
                    )}
                    <text x={groupX + 18} y={128} textAnchor="middle" fontSize="10" fill="#546663">
                      {pt.shortLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </section>
      </div>
    </div>
  );
};
