import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAverageSocialHours,
  calculateHabitStreak,
  calculateTotals,
  classifyQuiz,
  createEmptyEntry,
  formatCountdown,
  generateOfflineReply,
  getBreathPhase,
} from './wellness';

test('formatCountdown formats minutes and seconds with zero padding', () => {
  assert.deepEqual(formatCountdown(1500), {
    minutes: '25',
    seconds: '00',
    display: '25:00',
  });
  assert.deepEqual(formatCountdown(65), {
    minutes: '01',
    seconds: '05',
    display: '01:05',
  });
  assert.deepEqual(formatCountdown(-10), {
    minutes: '00',
    seconds: '00',
    display: '00:00',
  });
});

test('classifyQuiz maps answers to correct insight keys', () => {
  assert.equal(classifyQuiz({ focusControl: null, dailyTaskDifficulty: true }), null);
  assert.equal(classifyQuiz({ focusControl: true, dailyTaskDifficulty: false }), 'balanced');
  assert.equal(classifyQuiz({ focusControl: false, dailyTaskDifficulty: false }), 'scattered');
  assert.equal(classifyQuiz({ focusControl: false, dailyTaskDifficulty: true }), 'overwhelmed');
  assert.equal(classifyQuiz({ focusControl: true, dailyTaskDifficulty: true }), 'steadyFocus');
});

test('calculateHabitStreak counts consecutive logged days and preserves active streak from yesterday', () => {
  const entries = {
    '2026-12-27': { ...createEmptyEntry('2026-12-27'), readBook: true },
    '2026-12-28': { ...createEmptyEntry('2026-12-28'), readBook: true },
    '2026-12-29': { ...createEmptyEntry('2026-12-29'), readBook: true },
  };
  assert.equal(calculateHabitStreak(entries, 'readBook', '2026-12-30'), 3);
  assert.equal(
    calculateHabitStreak(
      { ...entries, '2026-12-30': { ...createEmptyEntry('2026-12-30'), readBook: true } },
      'readBook',
      '2026-12-30'
    ),
    4
  );
  assert.equal(calculateHabitStreak(entries, 'drewPicture', '2026-12-30'), 0);
});

test('calculateAverageSocialHours and calculateTotals aggregate saved logs', () => {
  const entries = {
    '2026-12-28': {
      ...createEmptyEntry('2026-12-28'),
      socialHours: 2,
      focusSessions: 2,
      focusMinutes: 50,
    },
    '2026-12-29': {
      ...createEmptyEntry('2026-12-29'),
      socialHours: 4,
      focusSessions: 1,
      focusMinutes: 35,
    },
    '2026-12-30': createEmptyEntry('2026-12-30'),
  };
  assert.equal(calculateAverageSocialHours(entries), 3);
  assert.deepEqual(calculateTotals(entries), { totalSessions: 3, totalMinutes: 85 });
  assert.equal(calculateAverageSocialHours({}), null);
});

test('getBreathPhase transitions cleanly across 4-4-6 cycle', () => {
  assert.equal(getBreathPhase(0).phase, 'inhale');
  assert.equal(getBreathPhase(4).phase, 'hold');
  assert.equal(getBreathPhase(8).phase, 'exhale');
  assert.equal(getBreathPhase(14).phase, 'inhale');
  assert.equal(getBreathPhase(14).cycleCount, 1);
});

test('generateOfflineReply returns contextual Arabic and English support without em dashes', () => {
  const arReply = generateOfflineReply('أشعر بضغط الدراسة', 'ar');
  const enReply = generateOfflineReply('I feel anxious before exams', 'en');
  assert.ok(arReply.includes('25 دقيقة'));
  assert.ok(enReply.length > 20);
  assert.equal(arReply.includes('—'), false);
  assert.equal(enReply.includes('—'), false);
});
