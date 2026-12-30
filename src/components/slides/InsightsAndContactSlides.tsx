import React, { useRef, useState, useEffect } from 'react';
import { Search, Copy, Check, ExternalLink, RotateCcw } from 'lucide-react';
import { ChatMessage, Language } from '../../types';
import { CONTENT, DEVELOPER_LINKS } from '../../i18n/content';
import { ConcentricArcs } from '../DecorativeArcs';

interface EducateProps {
  language: Language;
}

export const EducateSlide: React.FC<EducateProps> = ({ language }) => {
  const t = CONTENT[language];
  const isRtl = language === 'ar';

  return (
    <div dir="ltr" className="relative flex-1 w-full min-h-[calc(100vh-1px)] flex items-center">
      {/* Right concentric hairline arcs matching prototype */}
      <ConcentricArcs
        className="absolute -top-44 -right-24 sm:-right-28 w-[520px] sm:w-[700px] h-[520px] sm:h-[700px]"
        strokeColor="#7b8799"
        opacity={0.28}
      />

      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className={`relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-14 pt-28 pb-28 flex flex-col gap-6 sm:gap-8 ${
          isRtl ? 'items-start text-right' : 'items-start text-left'
        }`}
      >
        <h1 className="font-display text-4xl sm:text-6xl md:text-[72px] font-extrabold text-[#35534e] leading-[1.12] text-balance max-w-4xl">
          {t.educate.titleLine1}
          <br />
          {t.educate.titleLine2}
        </h1>

        <div className="space-y-6 max-w-2xl text-base sm:text-xl leading-[1.85] text-[#4f5d5b] font-medium">
          <p>{t.educate.p1}</p>
          <p>{t.educate.p2}</p>
        </div>
      </div>
    </div>
  );
};

interface TrackingProps {
  language: Language;
  selectedHours: number | null;
  averageHours: number | null;
  onSelectHours: (hours: number) => void;
}

export const TrackingSlide: React.FC<TrackingProps> = ({
  language,
  selectedHours,
  averageHours,
  onSelectHours,
}) => {
  const t = CONTENT[language];
  const isRtl = language === 'ar';
  const displayIndex = selectedHours ?? 3;

  return (
    <div dir="ltr" className="relative flex-1 w-full min-h-[calc(100vh-1px)] flex items-center">
      {/* Left concentric hairline arcs matching prototype */}
      <ConcentricArcs
        className="absolute -top-40 -left-32 w-[500px] sm:w-[680px] h-[500px] sm:h-[680px]"
        strokeColor="#7b8799"
        opacity={0.28}
      />

      {/* Dark slate rounded backdrop behind the phone mockup at bottom-right */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute bottom-0 right-0 w-[44%] max-w-[560px] h-[47%] bg-[#35534e] rounded-tl-[26px]"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-14 pt-28 pb-16 lg:pb-0 grid grid-cols-1 lg:grid-cols-12 items-end gap-10">
        {/* Left side: Question & vertical interactive hours picker */}
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className={`lg:col-span-7 flex flex-col gap-6 sm:gap-8 lg:pb-24 ${
            isRtl ? 'text-right' : 'text-left'
          }`}
        >
          <h1 className="font-display text-4xl sm:text-5xl md:text-[58px] font-extrabold text-[#35534e] leading-[1.15] text-balance">
            {t.tracking.titleLine1}
            <br />
            {t.tracking.titleLine2}
          </h1>

          <div
            role="radiogroup"
            aria-label={t.tracking.titleLine2}
            className="flex flex-col items-center gap-3 self-center"
          >
            {t.tracking.options.map((label, hours) => {
              const active = selectedHours === hours;
              const isHighlighted = active || (selectedHours === null && hours === displayIndex);
              return (
                <button
                  key={hours}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onSelectHours(hours)}
                  className={`min-h-[40px] px-4 py-1 text-lg sm:text-xl transition-all cursor-pointer font-display ${
                    active
                      ? 'font-extrabold text-[#35534e] scale-105'
                      : isHighlighted
                      ? 'font-bold text-[#35534e]/85'
                      : 'font-normal text-[#6d7a7e] hover:text-[#35534e]'
                  }`}
                >
                  {active ? `| ${label} |` : label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-[#526562]">
            {selectedHours !== null ? (
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#0d7c8b]">
                <Check className="h-4 w-4" aria-hidden="true" />
                {t.tracking.savedHint}
              </span>
            ) : (
              <span>
                {t.tracking.weeklyAvg}:{' '}
                <strong className="tabular-nums">
                  {averageHours !== null ? `${averageHours} ${t.tracking.hoursUnit}` : t.tracking.noData}
                </strong>
              </span>
            )}
          </div>
        </div>

        {/* Right side: Exact black phone frame containing the exact attached portrait photo */}
        <div
          dir="ltr"
          className="lg:col-span-5 flex justify-center lg:justify-end lg:pr-10 pt-4"
        >
          <div className="relative w-[280px] sm:w-[340px] md:w-[370px] rounded-t-[48px] bg-[#0e1011] p-3 pb-0 shadow-2xl shadow-black/25">
            {/* Speaker notch */}
            <div className="mx-auto mb-2.5 mt-1 flex items-center justify-center gap-3">
              <div className="h-1.5 w-14 rounded-full bg-[#36393b]" />
              <div className="h-2.5 w-2.5 rounded-full bg-[#2c3032]" />
            </div>
            <div className="h-[340px] sm:h-[420px] md:h-[460px] w-full overflow-hidden rounded-t-[34px] bg-[#d8dce0]">
              <img
                src="/assets/tracking-portrait.jpg"
                alt={language === 'ar' ? 'صورة شخصية هادئة' : 'Calm portrait inside phone frame'}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface DomibotProps {
  language: Language;
  messages: ChatMessage[];
  isSending: boolean;
  onSendMessage: (text: string) => void;
  onClearChat: () => void;
}

export const DomibotSlide: React.FC<DomibotProps> = ({
  language,
  messages,
  isSending,
  onSendMessage,
  onClearChat,
}) => {
  const t = CONTENT[language];
  const [input, setInput] = useState('');
  const threadRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [messages, isSending]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = input.trim();
    if (!clean || isSending) return;
    onSendMessage(clean);
    setInput('');
  };

  return (
    <div dir="ltr" className="relative flex-1 w-full min-h-[calc(100vh-1px)] flex flex-col justify-center">
      {/* Right bottom concentric hairline arcs matching prototype */}
      <ConcentricArcs
        className="absolute -bottom-44 -right-24 sm:-right-16 w-[460px] sm:w-[680px] h-[460px] sm:h-[680px]"
        strokeColor="#dce5eb"
        opacity={0.42}
      />

      <div
        dir={language === 'ar' ? 'rtl' : 'ltr'}
        className={`relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-14 pt-28 pb-28 flex flex-col gap-7 sm:gap-9 ${
          language === 'ar' ? 'items-start text-right' : 'items-start text-left'
        }`}
      >
        <h1 className="font-display text-5xl sm:text-6xl md:text-[82px] text-white leading-tight">
          <span className="font-normal">{t.domibot.titlePrefix} </span>
          <strong className="font-extrabold tracking-wide">{t.domibot.titleBrand}</strong>
        </h1>

        {/* Exact rounded pill search/chat bar with magnifying glass icon */}
        <form onSubmit={handleSubmit} className="w-full max-w-xl relative">
          <label htmlFor="domibot-input" className="sr-only">
            {t.domibot.placeholder}
          </label>
          <input
            id="domibot-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.domibot.placeholder}
            maxLength={1000}
            className="w-full h-14 sm:h-16 rounded-full bg-[#eef0f3] text-[#354c58] placeholder:text-[#526570] px-6 sm:px-8 pe-16 text-lg sm:text-2xl font-medium shadow-md focus:outline-none focus:ring-2 focus:ring-white/80"
          />
          <button
            type="submit"
            disabled={isSending || !input.trim()}
            aria-label={t.domibot.sendAria}
            className="absolute top-1/2 -translate-y-1/2 end-3 h-11 w-11 rounded-full flex items-center justify-center text-[#506a78] hover:bg-[#506a78]/12 disabled:opacity-50 transition-colors cursor-pointer"
          >
            <Search className="h-6 w-6 stroke-[2.2]" aria-hidden="true" />
          </button>
        </form>

        {/* Empty state: exact quote + subtle starter prompts */}
        {messages.length === 0 ? (
          <div className="space-y-6 max-w-xl">
            <p className="text-xl sm:text-3xl text-[#1e2c33] font-medium px-2">
              {t.domibot.quote}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {t.domibot.emptyPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => onSendMessage(prompt)}
                  className="px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-sm border border-white/25 transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Live conversation thread styled harmoniously inside the calm blue slide */
          <div className="w-full max-w-2xl rounded-3xl bg-[#273d4a]/45 backdrop-blur-md border border-white/20 p-4 sm:p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs text-white/75 border-b border-white/15 pb-2">
              <span>
                {messages[messages.length - 1]?.source === 'gemini'
                  ? t.domibot.geminiNote
                  : t.domibot.offlineNote}
              </span>
              <button
                type="button"
                onClick={onClearChat}
                className="inline-flex items-center gap-1.5 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.domibot.clearChat}</span>
              </button>
            </div>

            <div
              ref={threadRef}
              className="max-h-[260px] sm:max-h-[300px] overflow-y-auto flex flex-col gap-3 pe-1"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm sm:text-base leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-white text-[#273d4a] font-medium'
                        : 'bg-[#5a7788]/85 text-white border border-white/15'
                    }`}
                  >
                    <p>{msg.text}</p>
                  </div>
                </div>
              ))}
              {isSending && (
                <div className="flex justify-start">
                  <div className="rounded-2xl px-4 py-2 text-sm text-white/85 bg-[#5a7788]/60">
                    {t.domibot.thinking}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

interface ContactProps {
  language: Language;
}

export const ContactSlide: React.FC<ContactProps> = ({ language }) => {
  const t = CONTENT[language];
  const isRtl = language === 'ar';
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (field: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  return (
    <div dir="ltr" className="relative flex-1 w-full min-h-[calc(100vh-1px)] flex items-center">
      {/* Crossing decorative hairline arcs matching prototype */}
      <ConcentricArcs
        className="absolute -top-48 -left-48 w-[640px] sm:w-[820px] h-[640px] sm:h-[820px]"
        strokeColor="#dce5eb"
        opacity={0.3}
      />
      <ConcentricArcs
        className="absolute -top-44 right-0 w-[640px] sm:w-[840px] h-[640px] sm:h-[840px]"
        strokeColor="#dce5eb"
        opacity={0.28}
      />

      {/* Light lavender curved shape bottom-left holding Omar Ahmed developer credit cleanly */}
      <div className="absolute bottom-0 left-0 w-[340px] h-[270px] sm:w-[500px] sm:h-[385px] md:w-[570px] md:h-[430px] bg-gradient-to-tr from-[#d3d9f5] to-[#eaecf9] rounded-tr-[100%] flex flex-col justify-end items-start p-7 sm:p-11 md:p-14 pb-12 sm:pb-16 z-10">
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className={`max-w-[230px] sm:max-w-[280px] space-y-2.5 text-[#35534e] ${
            isRtl ? 'text-right sm:mr-auto sm:ml-6' : 'text-left sm:ml-4'
          }`}
        >
          <p className="text-xs sm:text-sm font-bold tracking-wide text-[#35534e]/80">
            {t.contact.developerTitle}
          </p>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
              {t.contact.developerName}
            </p>
            <p className="text-xs sm:text-sm text-[#4a625e]">{t.contact.developerRole}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={DEVELOPER_LINKS.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#35534e] text-white text-xs font-bold hover:bg-[#243935] transition-colors"
            >
              <span>{t.contact.linkedInLabel}</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={DEVELOPER_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#35534e]/40 text-[#35534e] text-xs font-bold hover:bg-[#35534e]/10 transition-colors"
            >
              <span>{t.contact.githubLabel}</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Right side: exact Contact Us heading & info pinned right matching prototype */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-14 pt-28 pb-72 sm:pb-32 flex justify-end">
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className={`w-full max-w-md sm:max-w-lg flex flex-col gap-6 sm:gap-8 text-white ${
            isRtl ? 'text-right items-start' : 'text-left items-start'
          }`}
        >
          <h1 className="font-display text-6xl sm:text-7xl md:text-[86px] leading-tight">
            <strong className="font-extrabold">{t.contact.titleBold}</strong>{' '}
            <span className="font-normal">{t.contact.titleLight}</span>
          </h1>

          {/* Address */}
          <div className="space-y-1">
            <h2 className="font-display text-xl sm:text-2xl font-bold">{t.contact.addressLabel}</h2>
            <p dir="ltr" className="text-base sm:text-lg text-white/85 text-start">
              {t.contact.addressValue}
            </p>
          </div>

          {/* Phone */}
          <div className="space-y-1">
            <h2 className="font-display text-xl sm:text-2xl font-bold">{t.contact.phoneLabel}</h2>
            <div className="flex items-center gap-3">
              <a
                href="tel:99988777543"
                dir="ltr"
                className="text-base sm:text-lg text-white/85 hover:text-white tabular-nums"
              >
                {t.contact.phoneValue}
              </a>
              <button
                type="button"
                onClick={() => handleCopy('phone', t.contact.phoneValue)}
                aria-label="Copy phone"
                className="text-white/65 hover:text-white cursor-pointer"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-4 w-4 text-[#80ed99]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1">
            <h2 className="font-display text-xl sm:text-2xl font-bold">{t.contact.emailLabel}</h2>
            <div className="flex items-center gap-3">
              <a
                href={`mailto:${t.contact.emailValue}`}
                dir="ltr"
                className="text-base sm:text-lg text-white/85 hover:text-white"
              >
                {t.contact.emailValue}
              </a>
              <button
                type="button"
                onClick={() => handleCopy('email', t.contact.emailValue)}
                aria-label="Copy email"
                className="text-white/65 hover:text-white cursor-pointer"
              >
                {copiedField === 'email' ? (
                  <Check className="h-4 w-4 text-[#80ed99]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
