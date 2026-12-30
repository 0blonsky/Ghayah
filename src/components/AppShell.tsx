import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  Globe,
  Menu,
  X,
  ClipboardCheck,
  CheckSquare,
  Timer,
  Wind,
  Trees,
  BookOpen,
  BarChart2,
  NotebookPen,
  StickyNote,
  Dumbbell,
  ExternalLink,
  ArrowLeft,
  Volume2,
  VolumeX,
  Play,
  Pause,
} from 'lucide-react';
import { Language, PageId } from '../types';
import { CONTENT, DEVELOPER_LINKS, FEATURE_PAGES } from '../i18n/content';
import { formatCountdown } from '../utils/wellness';

export type NavTheme = 'dark-on-light' | 'light-on-dark' | 'light-on-scenic';
export type BadgeStyle = 'dark-left' | 'dark-right' | 'light-left' | 'light-right' | 'none';

export const FEATURE_ICONS: Record<
  Exclude<PageId, 'home' | 'about' | 'features'>,
  React.ComponentType<{ className?: string }>
> = {
  quiz: ClipboardCheck,
  habits: CheckSquare,
  timer: Timer,
  breathing: Wind,
  relax: Trees,
  journal: NotebookPen,
  notes: StickyNote,
  sports: Dumbbell,
  educate: BookOpen,
  tracking: BarChart2,
};

interface FloatingTimerInfo {
  visible: boolean;
  seconds: number;
  isRunning: boolean;
  label: string;
  onToggleRun: () => void;
  onOpen: () => void;
  onClose: () => void;
}

interface AppShellProps {
  pageId: PageId;
  language: Language;
  onToggleLanguage: () => void;
  onNavigate: (page: PageId) => void;
  bgClassName: string;
  navTheme: NavTheme;
  navAlign?: 'start' | 'end';
  badgeText?: string;
  badgeStyle?: BadgeStyle;
  badgeTarget?: PageId;
  scenicBackgroundUrl?: string;
  scenicCropTop?: boolean;
  showIntroFooter?: boolean;
  showBackToFeatures?: boolean;
  anyAudioPlaying?: boolean;
  onStopAllAudio?: () => void;
  floatingTimer?: FloatingTimerInfo;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  pageId,
  language,
  onToggleLanguage,
  onNavigate,
  bgClassName,
  navTheme,
  navAlign = 'end',
  badgeText,
  badgeStyle = 'none',
  badgeTarget,
  scenicBackgroundUrl,
  scenicCropTop = false,
  showIntroFooter = false,
  showBackToFeatures = false,
  anyAudioPlaying = false,
  onStopAllAudio,
  floatingTimer,
  children,
}) => {
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const t = CONTENT[language];
  const isRtl = language === 'ar';

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setFeaturesOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFeaturesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onEsc);
    };
  }, []);

  const navTextClass =
    navTheme === 'dark-on-light'
      ? 'text-[#4d5f5c] hover:text-[#0d1c6e]'
      : navTheme === 'light-on-scenic'
      ? 'text-white drop-shadow-[0_1px_5px_rgba(0,0,0,0.75)] hover:text-[#e6f7fa]'
      : 'text-white/85 hover:text-white';

  const navActiveClass =
    navTheme === 'dark-on-light'
      ? 'text-[#0d1c6e] font-bold'
      : navTheme === 'light-on-scenic'
      ? 'text-white font-bold drop-shadow-[0_1px_5px_rgba(0,0,0,0.85)]'
      : 'text-white font-bold';

  const isFeatureActive =
    pageId === 'features' || (FEATURE_PAGES as PageId[]).includes(pageId);

  const renderBadge = () => {
    if (!badgeText || badgeStyle === 'none') return null;

    const isRight = badgeStyle === 'dark-right' || badgeStyle === 'light-right';
    const isLight = badgeStyle === 'light-left' || badgeStyle === 'light-right';

    const shapeClass = isRight
      ? 'right-0 rounded-l-full pl-6 pr-5 sm:pl-10 sm:pr-8'
      : 'left-0 rounded-r-full pr-6 pl-5 sm:pr-10 sm:pl-8';

    const colorClass = isLight
      ? isRight
        ? 'pill-badge-light-rtl font-display font-extrabold tracking-wide'
        : 'pill-badge-light font-display font-extrabold tracking-wide'
      : 'pill-badge-dark font-display font-bold tracking-wide';

    return (
      <button
        type="button"
        onClick={() => onNavigate(badgeTarget ?? (pageId === 'home' ? 'about' : 'features'))}
        className={`absolute z-30 top-5 sm:top-7 h-10 sm:h-11 flex items-center justify-center whitespace-nowrap shrink-0 max-w-[calc(100vw-136px)] sm:max-w-none text-xs sm:text-sm md:text-base shadow-sm transition-transform duration-150 hover:scale-[1.02] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${shapeClass} ${colorClass}`}
      >
        <span className="truncate">{badgeText}</span>
      </button>
    );
  };

  const navPos =
    navAlign === 'start'
      ? 'left-6 sm:left-14 top-6 sm:top-8'
      : 'right-6 sm:right-14 top-6 sm:top-8';

  // Anchor dropdown inward from whichever side the navbar sits on (prevents English left-edge clipping!)
  const dropdownAlignClass =
    navAlign === 'start' ? 'left-0 origin-top-left' : 'right-0 origin-top-right';

  const footerTextClass =
    navTheme === 'dark-on-light'
      ? 'text-[#35534e] border-[#35534e]/10 bg-white/45'
      : 'text-white/90 border-white/15 bg-black/18';

  const footerLinkClass =
    navTheme === 'dark-on-light'
      ? 'text-[#35534e] hover:text-[#0d7c8b]'
      : 'text-white hover:text-[#c6eef2]';

  const showFloatingWidgets = anyAudioPlaying || Boolean(floatingTimer?.visible);

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`relative ${pageId === 'relax' ? 'h-screen overflow-hidden' : 'min-h-screen overflow-x-hidden'} w-full flex flex-col justify-between ${bgClassName}`}
    >
      {/* Crisp full-bleed scenic painting on Relaxation page (crops legacy baked-in top bar on relax-1..3) */}
      {scenicBackgroundUrl && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={scenicBackgroundUrl}
            alt={t.pageLabels[pageId]}
            referrerPolicy="no-referrer"
            className={`h-full w-full object-cover select-none transition-all duration-500 ${
              scenicCropTop ? 'object-bottom origin-bottom scale-[1.22]' : 'object-center'
            }`}
          />
        </div>
      )}

      {/* Subtle corner badge pill (DOMINO EFFECT shows ONLY on Home and opens About!) */}
      {renderBadge()}

      {/* Desktop Top Navigation */}
      <header
        dir="ltr"
        className={`hidden md:flex items-center gap-7 lg:gap-9 absolute z-40 text-sm lg:text-base whitespace-nowrap ${navPos}`}
      >
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            pageId === 'home' ? navActiveClass : navTextClass
          }`}
        >
          {t.nav.home}
        </button>

        <button
          type="button"
          onClick={() => onNavigate('about')}
          className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            pageId === 'about' ? navActiveClass : navTextClass
          }`}
        >
          {t.nav.about}
        </button>

        {/* Dedicated Features Menu Dropdown (always opens cleanly inside viewport in AR & EN!) */}
        <div ref={dropdownRef} className="relative">
          <button
            type="button"
            aria-expanded={featuresOpen}
            aria-haspopup="menu"
            onClick={() => setFeaturesOpen((prev) => !prev)}
            className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              isFeatureActive ? navActiveClass : navTextClass
            }`}
          >
            <span>{t.nav.features}</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-150 ${featuresOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          {featuresOpen && (
            <div
              role="menu"
              dir={isRtl ? 'rtl' : 'ltr'}
              className={`absolute top-full mt-3 ${dropdownAlignClass} w-[min(560px,calc(100vw-32px))] max-h-[76vh] overflow-y-auto rounded-2xl bg-white/97 backdrop-blur-md text-[#324a46] shadow-2xl border border-[#35534e]/12 p-3 z-50`}
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  onNavigate('features');
                  setFeaturesOpen(false);
                }}
                className="w-full px-3.5 py-2 mb-2 rounded-xl text-start text-xs font-extrabold text-[#0d7c8b] bg-[#0d7c8b]/8 hover:bg-[#0d7c8b]/14 transition-colors cursor-pointer"
              >
                {t.pageLabels.features} ({FEATURE_PAGES.length})
              </button>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                {FEATURE_PAGES.map((fid) => {
                  const Icon = FEATURE_ICONS[fid];
                  const active = pageId === fid;
                  return (
                    <button
                      key={fid}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        onNavigate(fid);
                        setFeaturesOpen(false);
                      }}
                      className={`w-full flex items-start gap-2.5 px-3 py-2.5 rounded-xl text-start transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#35534e] text-white'
                          : 'hover:bg-[#f0f2fc] text-[#324a46]'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 mt-0.5 shrink-0 ${
                          active ? 'text-white' : 'text-[#0d7c8b]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="min-w-0">
                        <span className="block text-sm font-bold leading-tight">
                          {t.pageLabels[fid]}
                        </span>
                        <span
                          className={`block text-[11px] leading-snug whitespace-normal mt-0.5 ${
                            active ? 'text-white/80' : 'text-[#647572]'
                          }`}
                        >
                          {t.featureDescriptions[fid]}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Clean single-line AR / EN toggle */}
        <button
          type="button"
          onClick={onToggleLanguage}
          aria-label={language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
            navTheme === 'dark-on-light'
              ? 'border-[#35534e]/30 text-[#35534e] hover:bg-[#35534e]/10'
              : navTheme === 'light-on-scenic'
              ? 'bg-black/30 border-white/50 text-white hover:bg-black/45'
              : 'border-white/40 text-white hover:bg-white/15'
          }`}
        >
          <Globe className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.nav.switchLang}</span>
        </button>
      </header>

      {/* Mobile Top Controls */}
      <div className="flex md:hidden items-center gap-2 absolute top-5 right-4 z-40">
        <button
          type="button"
          onClick={onToggleLanguage}
          aria-label={language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
          className={`h-9 px-3 rounded-full text-xs font-bold border inline-flex items-center gap-1 cursor-pointer ${
            navTheme === 'dark-on-light'
              ? 'bg-white/85 border-[#35534e]/25 text-[#35534e]'
              : 'bg-black/35 border-white/40 text-white backdrop-blur-xs'
          }`}
        >
          <Globe className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.nav.switchLang}</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label={t.nav.menu}
          className={`h-9 w-9 rounded-full border flex items-center justify-center cursor-pointer ${
            navTheme === 'dark-on-light'
              ? 'bg-white/85 border-[#35534e]/25 text-[#35534e]'
              : 'bg-black/35 border-white/40 text-white backdrop-blur-xs'
          }`}
        >
          <Menu className="h-4.5 w-4.5" aria-hidden="true" />
        </button>
      </div>

      {/* Working "Back to Features" bar placed strictly ABOVE main in stacking context (zero dead clicks!) */}
      {showBackToFeatures && (
        <div
          dir="ltr"
          className="relative z-30 max-w-7xl w-full mx-auto px-5 sm:px-14 pt-20 sm:pt-24 pb-1 flex justify-start"
        >
          <button
            type="button"
            onClick={() => onNavigate('features')}
            dir={isRtl ? 'rtl' : 'ltr'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              navTheme === 'dark-on-light'
                ? 'bg-white/65 hover:bg-white text-[#35534e]'
                : navTheme === 'light-on-scenic'
                ? 'bg-black/35 hover:bg-black/50 text-white backdrop-blur-xs'
                : 'bg-white/14 hover:bg-white/24 text-white'
            }`}
          >
            <ArrowLeft className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
            <span>{t.nav.backToFeatures}</span>
          </button>
        </div>
      )}

      {/* Main page content */}
      <main className="relative z-20 flex-1 w-full flex flex-col animate-slide-in">{children}</main>

      {/* Subtle developer credit footer ONLY on introductory pages (Home & About) */}
      {showIntroFooter && (
        <footer
          dir={isRtl ? 'rtl' : 'ltr'}
          className={`relative z-30 w-full border-t backdrop-blur-xs px-6 sm:px-12 py-3 text-xs ${footerTextClass}`}
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <p className="font-medium opacity-85">{t.credits.projectNote}</p>
            <div className="flex flex-wrap items-center gap-3">
              <span>
                {t.credits.developedBy}{' '}
                <strong className="font-display font-extrabold">{t.credits.developerName}</strong>
              </span>
              <a
                href={DEVELOPER_LINKS.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 font-bold underline-offset-4 hover:underline ${footerLinkClass}`}
              >
                <span>{t.credits.linkedInLabel}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={DEVELOPER_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 font-bold underline-offset-4 hover:underline ${footerLinkClass}`}
              >
                <span>{t.credits.githubLabel}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </footer>
      )}

      {/* Global Floating Audio Stop Pill & Floating Mini Timer Widget */}
      {showFloatingWidgets && (
        <div
          dir="ltr"
          className="fixed bottom-4 left-4 z-50 flex flex-col items-start gap-2 pointer-events-none"
        >
          {floatingTimer?.visible && (
            <div
              dir={isRtl ? 'rtl' : 'ltr'}
              className="pointer-events-auto flex items-center gap-2.5 rounded-2xl bg-[#182933]/92 backdrop-blur-md text-white border border-white/20 px-3.5 py-2.5 shadow-2xl"
            >
              <button
                type="button"
                onClick={floatingTimer.onOpen}
                aria-label={t.floating.openTimer}
                className="flex flex-col text-start cursor-pointer"
              >
                <span className="text-[10px] font-bold text-[#9be4d2] leading-tight">
                  {floatingTimer.label}
                </span>
                <span className="font-display text-xl font-extrabold tabular-nums leading-tight">
                  {formatCountdown(floatingTimer.seconds).display}
                </span>
              </button>
              <button
                type="button"
                onClick={floatingTimer.onToggleRun}
                aria-label={floatingTimer.isRunning ? t.timer.pause : t.timer.resume}
                className="h-8 w-8 rounded-full bg-white text-[#182933] flex items-center justify-center cursor-pointer"
              >
                {floatingTimer.isRunning ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={floatingTimer.onClose}
                aria-label={t.floating.closeTimer}
                className="h-7 w-7 rounded-full hover:bg-white/15 flex items-center justify-center text-white/80 hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {anyAudioPlaying && onStopAllAudio && (
            <button
              type="button"
              onClick={onStopAllAudio}
              dir={isRtl ? 'rtl' : 'ltr'}
              className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#182933]/90 hover:bg-[#101c24] backdrop-blur-md text-white border border-white/20 px-4 py-2 text-xs font-bold shadow-xl transition-colors cursor-pointer"
            >
              <Volume2 className="h-3.5 w-3.5 text-[#8be6c2]" aria-hidden="true" />
              <span>{t.floating.audioPlaying}</span>
              <span className="opacity-45">|</span>
              <VolumeX className="h-3.5 w-3.5 text-[#ffc5c5]" aria-hidden="true" />
              <span>{t.floating.stopAudio}</span>
            </button>
          )}
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs md:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
            className="h-full w-full max-w-xs bg-[#f6f7fe] text-[#324a46] shadow-2xl overflow-y-auto p-6 flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#35534e]/12 pb-3">
              <span className="font-display text-lg font-extrabold text-[#35534e]">
                {t.badges.brand}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={t.nav.close}
                className="h-9 w-9 rounded-full flex items-center justify-center hover:bg-[#35534e]/10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-1">
              {(['home', 'about', 'features'] as PageId[]).map((pid) => (
                <button
                  key={pid}
                  type="button"
                  onClick={() => {
                    onNavigate(pid);
                    setMobileOpen(false);
                  }}
                  className={`w-full text-start px-3.5 py-2.5 rounded-xl text-sm font-bold cursor-pointer ${
                    pageId === pid ? 'bg-[#35534e] text-white' : 'hover:bg-white'
                  }`}
                >
                  {t.pageLabels[pid]}
                </button>
              ))}
            </div>

            <div className="border-t border-[#35534e]/12 pt-3 flex flex-col gap-1">
              <p className="text-xs font-bold text-[#5d6e6b] px-2 pb-1">{t.nav.features}</p>
              {FEATURE_PAGES.map((fid) => {
                const Icon = FEATURE_ICONS[fid];
                return (
                  <button
                    key={fid}
                    type="button"
                    onClick={() => {
                      onNavigate(fid);
                      setMobileOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-start cursor-pointer ${
                      pageId === fid ? 'bg-[#0d7c8b] text-white font-bold' : 'hover:bg-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.pageLabels[fid]}</span>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
