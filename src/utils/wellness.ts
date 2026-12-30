import { DailyEntry, Language, QuizAnswers } from '../types';

export function getDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function createEmptyEntry(dateKey: string): DailyEntry {
  return {
    dateKey,
    quiz: { focusControl: null, dailyTaskDifficulty: null },
    readBook: null,
    drewPicture: null,
    socialHours: null,
    focusSessions: 0,
    focusMinutes: 0,
    breathingCycles: 0,
  };
}

export function formatCountdown(totalSeconds: number): { minutes: string; seconds: string; display: string } {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  const minutes = String(m).padStart(2, '0');
  const seconds = String(s).padStart(2, '0');
  return { minutes, seconds, display: `${minutes}:${seconds}` };
}

export function classifyQuiz(quiz: QuizAnswers): 'balanced' | 'scattered' | 'overwhelmed' | 'steadyFocus' | null {
  if (quiz.focusControl === null || quiz.dailyTaskDifficulty === null) {
    return null;
  }
  if (quiz.focusControl && !quiz.dailyTaskDifficulty) return 'balanced';
  if (!quiz.focusControl && !quiz.dailyTaskDifficulty) return 'scattered';
  if (!quiz.focusControl && quiz.dailyTaskDifficulty) return 'overwhelmed';
  return 'steadyFocus';
}

export function calculateHabitStreak(
  entries: Record<string, DailyEntry>,
  habit: 'readBook' | 'drewPicture',
  todayKey: string = getDateKey()
): number {
  const baseDate = new Date(`${todayKey}T00:00:00`);
  let streak = 0;

  // Allow streak to stay alive if today isn't logged yet, starting from yesterday
  const startOffset = entries[todayKey]?.[habit] === true ? 0 : 1;
  for (let i = startOffset; i < 365; i += 1) {
    const checkDate = new Date(baseDate);
    checkDate.setDate(baseDate.getDate() - i);
    const key = getDateKey(checkDate);
    if (entries[key]?.[habit] === true) {
      streak += 1;
    } else {
      break;
    }
  }
  return streak;
}

export function calculateAverageSocialHours(entries: Record<string, DailyEntry>): number | null {
  const values = Object.values(entries)
    .map((entry) => entry.socialHours)
    .filter((v): v is number => typeof v === 'number' && v >= 0);

  if (values.length === 0) return null;
  const sum = values.reduce((acc, v) => acc + v, 0);
  return Math.round((sum / values.length) * 10) / 10;
}

export function calculateTotals(entries: Record<string, DailyEntry>): {
  totalSessions: number;
  totalMinutes: number;
} {
  return Object.values(entries).reduce(
    (acc, entry) => ({
      totalSessions: acc.totalSessions + (entry.focusSessions || 0),
      totalMinutes: acc.totalMinutes + (entry.focusMinutes || 0),
    }),
    { totalSessions: 0, totalMinutes: 0 }
  );
}

export type BreathPhase = 'idle' | 'inhale' | 'hold' | 'exhale';

export function getBreathPhase(elapsedSeconds: number): {
  phase: BreathPhase;
  secondsInPhase: number;
  phaseDuration: number;
  cycleCount: number;
} {
  // Calm 4-4-6 breathing cycle (14 seconds total)
  const inhaleDur = 4;
  const holdDur = 4;
  const exhaleDur = 6;
  const totalDur = inhaleDur + holdDur + exhaleDur;

  if (elapsedSeconds < 0) {
    return { phase: 'idle', secondsInPhase: 0, phaseDuration: inhaleDur, cycleCount: 0 };
  }

  const cycleCount = Math.floor(elapsedSeconds / totalDur);
  const pos = elapsedSeconds % totalDur;

  if (pos < inhaleDur) {
    return { phase: 'inhale', secondsInPhase: pos, phaseDuration: inhaleDur, cycleCount };
  }
  if (pos < inhaleDur + holdDur) {
    return { phase: 'hold', secondsInPhase: pos - inhaleDur, phaseDuration: holdDur, cycleCount };
  }
  return {
    phase: 'exhale',
    secondsInPhase: pos - inhaleDur - holdDur,
    phaseDuration: exhaleDur,
    cycleCount,
  };
}

export function generateOfflineReply(message: string, language: Language): string {
  const lower = message.trim().toLowerCase();

  const mentionsStudy =
    /study|exam|school|homework|college|task|focus|مذاكرة|دراسة|امتحان|مهام|تركيز|تشتت/.test(lower);
  const mentionsSleep =
    /sleep|tired|night|insomnia|exhaust|نوم|ارهاق|تعبان|ليل|سهر/.test(lower);
  const mentionsAnxiety =
    /anxious|anxiety|stress|worry|panic|scared|sad|overwhelm|قلق|خوف|توتر|ضغط|حزين|متضايق/.test(lower);
  const mentionsPhone =
    /phone|social|scroll|tiktok|instagram|screen|addict|هاتف|موبايل|تواصل|شاشة|سوشيال/.test(lower);

  if (language === 'ar') {
    if (mentionsStudy) {
      return 'أفهم أن ضغط الدراسة قد يربك ذهنك. ابدأ بمهمة واحدة صغيرة لمدة 25 دقيقة في صفحة المؤقت، وأبعد الهاتف مؤقتا. بعد الجلسة خذ نفسا عميقا واشرب كوبا من الماء.';
    }
    if (mentionsSleep) {
      return 'جسمك يطلب الراحة الآن. حاول إبعاد الشاشات لعشر دقائق، وجرب تمرين التنفس الهادئ هنا (شهيق 4 ثوان، حبس 4 ثوان، زفير 6 ثوان). ستشعر بالهدوء تدريجيا.';
    }
    if (mentionsPhone) {
      return 'مراقبة وقت الشاشة خطوة ممتازة. يمكنك تحديد ساعة معينة لفتح التطبيقات اليوم، واستبدال التمرير العشوائي بصفحة من كتاب أو خمس دقائق من الاسترخاء مع صوت المطر.';
    }
    if (mentionsAnxiety) {
      return 'خذ نفسا بطيئا الآن، لا يلزمك حل كل شيء في هذه اللحظة. اكتب الفكرة التي تزعجك في سطر واحد، واسأل نفسك: ما الخطوة البسيطة الواحدة التي أستطيع فعلها خلال عشر دقائق؟';
    }
    return 'شكرا لأنك شاركت ما يدور في بالك. تذكر أن الخطوات الصغيرة تصنع أثرا كبيرا. يمكنك تجربة تمرين التنفس أو فتح صفحة الاسترخاء لبضع دقائق ثم العودة بهدوء.';
  }

  if (mentionsStudy) {
    return 'Study pressure can scatter your mind quickly. Pick one small task and open the 25 minute Pomodoro timer here. Put your phone aside for that block, then rest for five minutes with water.';
  }
  if (mentionsSleep) {
    return 'Your body is asking to slow down. Set screens aside for ten minutes and try the breathing exercise here (inhale 4 seconds, hold 4 seconds, exhale 6 seconds) to settle your nervous system.';
  }
  if (mentionsPhone) {
    return 'Noticing your screen time is already a great step. Try setting one clear window for social apps today and swap one scroll session for a page of a book or soft rain sounds.';
  }
  if (mentionsAnxiety) {
    return 'Take one slow breath right now. You do not need to solve everything in this minute. Write down what weighs on you in one sentence, then choose one tiny step you can handle in the next ten minutes.';
  }
  return 'Thank you for sharing what is on your mind. Small steady steps build real momentum. Whenever you want a reset, try the breathing guide or spend a quiet minute in the relaxation scenes here.';
}
