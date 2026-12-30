import React from 'react';
import { Check } from 'lucide-react';
import { Language, QuizAnswers } from '../../types';
import { CONTENT } from '../../i18n/content';
import { classifyQuiz } from '../../utils/wellness';
import { ConcentricArcs, SingleArcRing } from '../DecorativeArcs';

interface HomeProps {
  language: Language;
  onStart: () => void;
}

export const HomeSlide: React.FC<HomeProps> = ({ language }) => {
  const t = CONTENT[language];
  const isRtl = language === 'ar';

  return (
    <div dir="ltr" className="relative flex-1 w-full min-h-[calc(100vh-1px)] flex items-center">
      {/* Large concentric hairline arcs on the right matching the prototype */}
      <ConcentricArcs
        className="absolute -top-24 -right-32 sm:-right-44 w-[520px] sm:w-[760px] h-[520px] sm:h-[760px]"
        strokeColor="#7b8799"
        opacity={0.28}
      />

      {/* Dark slate rounded decorative anchor block peeking from bottom-left */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-8 sm:left-24 w-[48%] max-w-[540px] h-28 sm:h-36 bg-[#35534e] rounded-t-[26px] sm:rounded-t-[30px]"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-14 pt-28 pb-40 flex justify-end">
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className={`max-w-xl sm:max-w-2xl flex flex-col gap-5 sm:gap-7 ${
            isRtl ? 'text-right' : 'text-left'
          }`}
        >
          <h1 className="font-display text-7xl sm:text-8xl md:text-[108px] font-extrabold text-[#35534e] leading-[1.05] tracking-tight">
            {t.home.title}
          </h1>
          <p className="text-lg sm:text-2xl leading-[1.7] text-[#4f5d5b] font-medium">
            {t.home.descriptionPrefix}
            <strong className="font-bold text-[#35534e]">{t.home.descriptionBold}</strong>
            {t.home.descriptionSuffix}
          </p>
        </div>
      </div>
    </div>
  );
};

interface AboutProps {
  language: Language;
}

export const AboutSlide: React.FC<AboutProps> = ({ language }) => {
  const t = CONTENT[language];
  const isRtl = language === 'ar';

  return (
    <div dir="ltr" className="relative flex-1 w-full min-h-[calc(100vh-1px)] flex items-center">
      {/* Large glowing teal-to-green circle bottom-left with outer ring */}
      <div
        aria-hidden="true"
        className="absolute -bottom-44 -left-36 sm:-bottom-56 sm:-left-40 w-[440px] sm:w-[680px] h-[440px] sm:h-[680px] rounded-full circle-teal-gradient"
      />
      <SingleArcRing
        className="absolute -bottom-52 -left-44 sm:-bottom-64 sm:-left-48 w-[500px] sm:w-[760px] h-[500px] sm:h-[760px]"
        strokeColor="#d8e3e1"
        opacity={0.45}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-14 pt-28 pb-32 flex justify-end">
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className={`max-w-xl sm:max-w-2xl flex flex-col gap-3 sm:gap-5 ${
            isRtl ? 'text-right' : 'text-left'
          }`}
        >
          <h1 className="font-display text-6xl sm:text-7xl md:text-[92px] font-extrabold text-white leading-[1.08]">
            {t.about.title}
          </h1>
          <p className="font-display text-3xl sm:text-5xl md:text-[54px] font-normal tracking-wide text-white/95">
            {t.about.subtitle}
          </p>
          <p className="text-base sm:text-xl leading-[1.85] text-white/88 mt-2 max-w-xl">
            <strong className="font-bold text-white">{t.about.teamPrefix}</strong>
            {t.about.teamText}
          </p>
        </div>
      </div>
    </div>
  );
};

interface QuizProps {
  language: Language;
  answers: QuizAnswers;
  onChangeAnswer: (field: keyof QuizAnswers, value: boolean) => void;
}

export const QuizSlide: React.FC<QuizProps> = ({ language, answers, onChangeAnswer }) => {
  const t = CONTENT[language];
  const isRtl = language === 'ar';
  const insightKey = classifyQuiz(answers);

  return (
    <div dir="ltr" className="relative flex-1 w-full min-h-[calc(100vh-1px)] flex items-center">
      {/* Large teal organic curved backdrop behind the monitor on the left */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-32 sm:-left-40 w-[340px] sm:w-[540px] h-[440px] sm:h-[620px] rounded-full bg-[#0d7e8d]"
      />
      {/* Concentric hairline arcs top-right */}
      <ConcentricArcs
        className="hidden sm:block absolute -top-44 -right-24 w-[520px] h-[520px]"
        strokeColor="#7d8a96"
        opacity={0.22}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 pt-28 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        {/* Desktop iMac Monitor mockup holding the exact attached team photo on LEFT */}
        <div className="lg:col-span-5 flex flex-col items-start lg:-ml-8 order-2 lg:order-1">
          <div className="w-full max-w-[440px] rounded-2xl overflow-hidden shadow-2xl shadow-black/15 bg-[#e6e7e2]">
            <div className="bg-[#0e1112] p-3 sm:p-4 pb-5">
              <div className="aspect-[12/10] w-full overflow-hidden rounded-sm bg-[#2a3b39]">
                <img
                  src="/assets/quiz-team.jpg"
                  alt={language === 'ar' ? 'فريق طلاب يتناقش حول المهام' : 'Students collaborating in a bright room'}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
            <div className="h-10 sm:h-12 bg-[#e8e8e2]" />
          </div>
          <div className="w-36 h-12 sm:h-14 bg-[#c5c7c2] self-center [clip-path:polygon(14%_0%,86%_0%,100%_100%,0%_100%)]" />
        </div>

        {/* Right column: title & interactive Yes/No questions */}
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className={`lg:col-span-7 flex flex-col gap-6 sm:gap-8 order-1 lg:order-2 lg:pl-8 ${
            isRtl ? 'text-right' : 'text-left'
          }`}
        >
          <h1 className="font-display text-5xl sm:text-6xl md:text-[74px] font-extrabold text-[#35534e] leading-[1.08] text-balance">
            {t.quiz.titleLine1}
            <br />
            {t.quiz.titleLine2}
          </h1>

          {/* Question 1 */}
          <div className="space-y-2.5 max-w-xl">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#6c7b82] leading-snug">
              {t.quiz.q1}
            </h2>
            <div className="flex items-center gap-10">
              {[true, false].map((val) => {
                const active = answers.focusControl === val;
                return (
                  <button
                    key={String(val)}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeAnswer('focusControl', val)}
                    className={`min-h-[44px] px-4 py-1 text-lg sm:text-xl font-display font-bold transition-all cursor-pointer border-b-2 ${
                      active
                        ? 'text-[#35534e] border-[#35534e] scale-105'
                        : 'text-[#7f8e95] border-transparent hover:text-[#35534e]'
                    }`}
                  >
                    {val ? t.quiz.yes : t.quiz.no}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question 2 */}
          <div className="space-y-2.5 max-w-xl">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#6c7b82] leading-snug">
              {t.quiz.q2}
            </h2>
            <div className="flex items-center gap-10">
              {[true, false].map((val) => {
                const active = answers.dailyTaskDifficulty === val;
                return (
                  <button
                    key={String(val)}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeAnswer('dailyTaskDifficulty', val)}
                    className={`min-h-[44px] px-4 py-1 text-lg sm:text-xl font-display font-bold transition-all cursor-pointer border-b-2 ${
                      active
                        ? 'text-[#35534e] border-[#35534e] scale-105'
                        : 'text-[#7f8e95] border-transparent hover:text-[#35534e]'
                    }`}
                  >
                    {val ? t.quiz.yes : t.quiz.no}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic personalized insight */}
          <div className="min-h-[48px] max-w-xl pt-1">
            {insightKey ? (
              <p className="inline-flex items-start gap-2.5 rounded-2xl bg-white/75 px-4 py-3 text-sm sm:text-base font-medium text-[#35534e] shadow-xs">
                <Check className="h-5 w-5 shrink-0 mt-0.5 text-[#0d7c8b]" aria-hidden="true" />
                <span>{t.quiz.insights[insightKey]}</span>
              </p>
            ) : (
              <p className="text-sm text-[#6f7e82]">{t.quiz.promptHint}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface HabitProps {
  language: Language;
  type: 'reading' | 'drawing';
  value: boolean | null;
  streak: number;
  onSelect: (val: boolean) => void;
}

export const HabitSlide: React.FC<HabitProps> = ({
  language,
  type,
  value,
  streak,
  onSelect,
}) => {
  const copy = CONTENT[language][type];
  const isRtl = language === 'ar';

  return (
    <div dir="ltr" className="relative flex-1 w-full min-h-[calc(100vh-1px)] flex items-center">
      {/* Exact right concentric hairline arcs */}
      <ConcentricArcs
        className="absolute -top-40 -right-24 sm:-right-28 w-[520px] sm:w-[720px] h-[520px] sm:h-[720px]"
        strokeColor="#7b8799"
        opacity={0.28}
      />

      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className={`relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-14 pt-28 pb-28 flex flex-col gap-10 sm:gap-12 ${
          isRtl ? 'items-start text-right' : 'items-start text-left'
        }`}
      >
        <h1 className="font-display text-5xl sm:text-6xl md:text-[74px] font-extrabold text-[#35534e] leading-[1.15] text-balance">
          {copy.question}
        </h1>

        <div className="flex items-center gap-16 sm:gap-24 px-2 sm:px-12">
          {[true, false].map((choice) => {
            const active = value === choice;
            return (
              <button
                key={String(choice)}
                type="button"
                aria-pressed={active}
                onClick={() => onSelect(choice)}
                className={`min-h-[48px] px-5 py-1.5 font-display text-2xl sm:text-3xl font-extrabold transition-all cursor-pointer border-b-[3px] ${
                  active
                    ? 'text-[#35534e] border-[#35534e] scale-110'
                    : 'text-[#849297] border-transparent hover:text-[#35534e]'
                }`}
              >
                {choice ? copy.yes : copy.no}
              </button>
            );
          })}
        </div>

        <p className="max-w-2xl text-lg sm:text-2xl leading-[1.7] text-[#4f5e5c] font-medium">
          {copy.quote}
        </p>

        {/* Quiet feedback & streak counter */}
        <div className="flex flex-wrap items-center gap-4 text-sm sm:text-base text-[#506662]">
          {value !== null && (
            <span className="inline-flex items-center gap-2 font-semibold text-[#0d7c8b]">
              <Check className="h-4 w-4" aria-hidden="true" />
              {value ? copy.savedYes : copy.savedNo}
            </span>
          )}
          {streak > 0 && (
            <span className="tabular-nums font-medium text-[#35534e]/80">
              {copy.streakLabel}: {streak}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
