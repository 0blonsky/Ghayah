import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, RotateCcw, BarChart3, Globe } from 'lucide-react';
import { DailyEntry, Language, SlideId } from '../types';
import { CONTENT, SLIDE_ORDER } from '../i18n/content';
import {
  calculateAverageSocialHours,
  calculateHabitStreak,
  calculateTotals,
} from '../utils/wellness';

export type NavTheme = 'dark-on-light' | 'light-on-dark' | 'light-on-scenic';
export type BadgeStyle = 'dark-left' | 'dark-right' | 'light-left' | 'light-right' | 'none';
export type ArrowVariant = 'dark' | 'light' | 'teal';

interface SlideShellProps {
  slideId: SlideId;
  language: Language;
  onToggleLanguage: () => void;
  onNavigate: (slide: SlideId) => void;
  onNext: () => void;
  onPrev?: () => void;
  bgClassName: string;
  navTheme: NavTheme;
  navAlign?: 'start' | 'end' | 'in-block';
  badgeText?: string;
  badgeStyle?: BadgeStyle;
  arrowVariant?: ArrowVariant;
  arrowPosition?: 'right' | 'left';
  hideArrow?: boolean;
  scenicBackgroundUrl?: string;
  entries: Record<string, DailyEntry>;
  todayEntry: DailyEntry;
  onClearAllData: () => void;
  children: React.ReactNode;
}

export const SlideShell: React.FC<SlideShellProps> = ({
  slideId,
  language,
  onToggleLanguage,
  onNavigate,
  onNext,
  onPrev,
  bgClassName,
  navTheme,
  navAlign = 'end',
  badgeText,
  badgeStyle = 'none',
  arrowVariant = 'dark',
  arrowPosition = 'right',
  hideArrow = false,
  scenicBackgroundUrl,
  entries,
  todayEntry,
  onClearAllData,
  children,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmingClear, setConfirmingClear] = useState(false);
  const t = CONTENT[language];
  const isRtl = language === 'ar';

  const navTextClass =
    navTheme === 'dark-on-light'
      ? 'text-[#6c7b88] hover:text-[#0d1c6e]'
      : 'text-white/80 hover:text-white';

  const navActiveClass =
    navTheme === 'dark-on-light' ? 'text-[#0d1c6e] font-bold' : 'text-white font-bold';

  const isStartFlowActive = !['home', 'about', 'contact'].includes(slideId);

  const navItems: Array<{ key: 'home' | 'about' | 'startNow' | 'more'; active: boolean; action: () => void }> = [
    { key: 'home', active: slideId === 'home', action: () => onNavigate('home') },
    { key: 'about', active: slideId === 'about', action: () => onNavigate('about') },
    {
      key: 'startNow',
      active: isStartFlowActive,
      action: () => onNavigate(slideId === 'home' || slideId === 'about' || slideId === 'contact' ? 'quiz' : slideId),
    },
    { key: 'more', active: menuOpen || slideId === 'contact', action: () => setMenuOpen(true) },
  ];

  // Exact badge positioning matching prototype slides
  const renderBadge = () => {
    if (!badgeText || badgeStyle === 'none') return null;

    const isRight = badgeStyle === 'dark-right' || badgeStyle === 'light-right';
    const isLight = badgeStyle === 'light-left' || badgeStyle === 'light-right';

    const shapeClass = isRight
      ? 'right-0 rounded-l-full pl-8 pr-6 sm:pl-12 sm:pr-8'
      : 'left-0 rounded-r-full pr-8 pl-6 sm:pr-12 sm:pl-8';

    const colorClass = isLight
      ? isRight
        ? 'pill-badge-light-rtl font-display font-extrabold tracking-wide'
        : 'pill-badge-light font-display font-extrabold tracking-wide'
      : 'pill-badge-dark font-display font-bold tracking-wide';

    return (
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className={`absolute z-30 flex items-center whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-[1.02] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
          scenicBackgroundUrl
            ? 'top-5 sm:top-[42px] h-14 sm:h-[68px] min-w-[230px] sm:min-w-[335px] text-base sm:text-xl md:text-2xl'
            : 'top-6 sm:top-9 h-11 sm:h-13 text-sm sm:text-base md:text-lg'
        } ${shapeClass} ${colorClass}`}
      >
        {badgeText}
      </button>
    );
  };

  // Exact top nav horizontal placement
  const navContainerPos =
    navAlign === 'start'
      ? 'left-6 sm:left-14 top-7 sm:top-10'
      : navAlign === 'in-block'
      ? 'right-6 sm:right-14 top-7 sm:top-10'
      : 'right-6 sm:right-14 top-7 sm:top-10';

  const arrowColors =
    arrowVariant === 'light'
      ? 'bg-white text-[#35534e] hover:bg-white/95 shadow-lg shadow-black/15'
      : arrowVariant === 'teal'
      ? 'bg-[#0e8592] text-white hover:bg-[#1197a6] shadow-lg shadow-black/20'
      : 'bg-[#35534e] text-white hover:bg-[#2a423e] shadow-lg shadow-[#35534e]/25';

  const totals = calculateTotals(entries);
  const readingStreak = calculateHabitStreak(entries, 'readBook');
  const drawingStreak = calculateHabitStreak(entries, 'drewPicture');
  const avgSocial = calculateAverageSocialHours(entries);

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`relative min-h-screen w-full overflow-hidden flex flex-col justify-between ${bgClassName}`}
    >
      {/* Full-bleed scenic photo background for Relaxation slides */}
      {scenicBackgroundUrl && (
        <>
          <img
            src={scenicBackgroundUrl}
            alt={t.slideLabels[slideId]}
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center select-none"
          />
          {/* Subtle feathered top strip masks baked-in presentation nav cleanly without hiding the art */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-0 h-28 z-10 backdrop-blur-[7px] bg-gradient-to-b from-[#2f4c5f]/45 via-[#2f4c5f]/22 to-transparent"
          />
        </>
      )}

      {/* Optional edge-attached pill badge */}
      {renderBadge()}

      {/* Top navigation bar matching exact prototype link order */}
      <nav
        aria-label={language === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
        className={`absolute z-30 flex items-center gap-4 sm:gap-8 md:gap-11 text-sm sm:text-base whitespace-nowrap ${navContainerPos} ${
          badgeStyle === 'dark-right' || badgeStyle === 'light-right' ? 'max-sm:top-20' : ''
        } ${
          badgeStyle === 'dark-left' || badgeStyle === 'light-left' ? 'max-sm:top-20 max-sm:right-5' : ''
        }`}
      >
        {navItems.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={item.action}
            className={`whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${
              item.active ? navActiveClass : navTextClass
            }`}
          >
            {t.nav[item.key]}
          </button>
        ))}

        {/* Clean single-line AR / EN toggle */}
        <button
          type="button"
          onClick={onToggleLanguage}
          aria-label={language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
            navTheme === 'dark-on-light'
              ? 'border-[#35534e]/25 text-[#35534e] hover:bg-[#35534e]/10'
              : 'border-white/35 text-white hover:bg-white/15'
          }`}
        >
          <Globe className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.nav.switchLang}</span>
        </button>
      </nav>

      {/* Main slide content */}
      <main className="relative z-20 flex-1 w-full flex flex-col animate-slide-in">{children}</main>

      {/* Optional subtle previous slide arrow for easy backtracking */}
      {onPrev && slideId !== 'home' && (
        <button
          type="button"
          onClick={onPrev}
          aria-label={language === 'ar' ? 'الصفحة السابقة' : 'Previous page'}
          className={`fixed sm:absolute bottom-7 sm:bottom-9 z-30 h-10 w-10 rounded-full flex items-center justify-center opacity-45 hover:opacity-100 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
            arrowPosition === 'left' ? 'right-6 sm:right-10' : 'left-6 sm:left-10'
          } ${
            navTheme === 'dark-on-light'
              ? 'bg-[#35534e]/15 text-[#35534e]'
              : 'bg-white/20 text-white'
          }`}
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
      )}

      {/* Signature circular > arrow button */}
      {!hideArrow && (
        <button
          type="button"
          onClick={onNext}
          aria-label={t.home.nextAria}
          className={`fixed sm:absolute bottom-7 sm:bottom-11 z-30 h-14 w-14 sm:h-16 sm:w-16 rounded-full flex items-center justify-center transition-transform duration-150 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
            arrowPosition === 'left' ? 'left-7 sm:left-14' : 'right-7 sm:right-14'
          } ${arrowColors}`}
        >
          <ChevronRight className="h-8 w-8 stroke-[3]" aria-hidden="true" />
        </button>
      )}

      {/* Slide-out "More / أخرى" Drawer with All Pages + Local Progress Summary */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
          onClick={() => {
            setMenuOpen(false);
            setConfirmingClear(false);
          }}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.more}
            className="h-full w-full max-w-md bg-[#f6f7fe] text-[#324a46] shadow-2xl overflow-y-auto p-6 sm:p-8 flex flex-col gap-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#35534e]/12 pb-4">
              <h2 className="font-display text-2xl font-extrabold text-[#35534e]">
                {t.badges.brand}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setConfirmingClear(false);
                }}
                aria-label={t.nav.close}
                className="h-10 w-10 rounded-full flex items-center justify-center text-[#35534e] hover:bg-[#35534e]/10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Saved Progress Summary */}
            <section className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#35534e]">
                <BarChart3 className="h-4 w-4" aria-hidden="true" />
                <span>{t.progress.title}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/85 p-3.5 shadow-sm">
                  <p className="text-xs text-[#5d6e6b]">{t.progress.focusSessions}</p>
                  <p className="font-display text-2xl font-extrabold text-[#0d7c8b] tabular-nums">
                    {totals.totalSessions}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/85 p-3.5 shadow-sm">
                  <p className="text-xs text-[#5d6e6b]">{t.progress.focusMinutes}</p>
                  <p className="font-display text-2xl font-extrabold text-[#0d7c8b] tabular-nums">
                    {totals.totalMinutes}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/85 p-3.5 shadow-sm">
                  <p className="text-xs text-[#5d6e6b]">{t.progress.readingStreak}</p>
                  <p className="font-display text-xl font-extrabold text-[#35534e] tabular-nums">
                    {readingStreak} {t.progress.daysUnit}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/85 p-3.5 shadow-sm">
                  <p className="text-xs text-[#5d6e6b]">{t.progress.drawingStreak}</p>
                  <p className="font-display text-xl font-extrabold text-[#35534e] tabular-nums">
                    {drawingStreak} {t.progress.daysUnit}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/85 p-3.5 shadow-sm">
                  <p className="text-xs text-[#5d6e6b]">{t.progress.socialToday}</p>
                  <p className="font-display text-lg font-bold text-[#35534e] tabular-nums">
                    {todayEntry.socialHours !== null
                      ? `${todayEntry.socialHours} ${t.tracking.hoursUnit}`
                      : avgSocial !== null
                      ? `${avgSocial} ${t.tracking.hoursUnit}`
                      : t.progress.emptyValue}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/85 p-3.5 shadow-sm">
                  <p className="text-xs text-[#5d6e6b]">{t.progress.breathingToday}</p>
                  <p className="font-display text-2xl font-extrabold text-[#5b788b] tabular-nums">
                    {todayEntry.breathingCycles}
                  </p>
                </div>
              </div>
            </section>

            {/* Quick navigation to every single slide */}
            <section className="space-y-3">
              <p className="text-sm font-bold text-[#35534e]">{t.nav.allPages}</p>
              <div className="grid grid-cols-1 gap-1.5">
                {SLIDE_ORDER.map((id, idx) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      onNavigate(id);
                      setMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm transition-colors cursor-pointer ${
                      id === slideId
                        ? 'bg-[#35534e] text-white font-bold'
                        : 'bg-white/65 text-[#324a46] hover:bg-white'
                    }`}
                  >
                    <span>{t.slideLabels[id]}</span>
                    <span className="text-xs opacity-65 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* Reset local data safely inline */}
            <div className="pt-3 border-t border-[#35534e]/12 mt-auto">
              {!confirmingClear ? (
                <button
                  type="button"
                  onClick={() => setConfirmingClear(true)}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#5d6e6b] hover:text-[#35534e] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.progress.resetData}</span>
                </button>
              ) : (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onClearAllData();
                      setConfirmingClear(false);
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-[#35534e] text-white text-xs font-bold cursor-pointer"
                  >
                    {t.progress.confirmReset}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingClear(false)}
                    className="px-3.5 py-1.5 rounded-lg bg-white text-[#35534e] text-xs font-medium cursor-pointer"
                  >
                    {t.progress.cancel}
                  </button>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
