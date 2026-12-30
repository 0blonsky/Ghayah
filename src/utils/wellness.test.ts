import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildWeeklyChartData,
  calculateAverageSocialHours,
  calculateHabitStreak,
  calculateTotals,
  countCompletedHabits,
  createEmptyEntry,
  evaluateQuiz,
  formatCountdown,
  getBreathPhase,
} from './wellness.ts';

test('formatCountdown formats minutes and seconds with zero padding', () => {
  assert.deepEqual(formatCountdown(1500), { minutes: '25', seconds: '00', display: '25:00' });
  assert.deepEqual(formatCountdown(65), { minutes: '01', seconds: '05', display: '01:05' });
  assert.deepEqual(formatCountdown(-4), { minutes: '00', seconds: '00', display: '00:00' });
});

test('evaluateQuiz scores 10 questions and routes sports/hobbies/personality to matching tools', () => {
  const res = evaluateQuiz(
    {
      focusControl: 'no',
      energyLevels: 'no',
      mentalClutter: 'yes',
    },
    {
      selectedSports: ['running'],
      selectedHobbies: ['journaling'],
      personalityType: 'INFP',
    }
  );
  assert.equal(res.totalQuestions, 10);
  assert.equal(res.answeredCount, 3);
  assert.equal(res.scorePercent, 0);
  assert.equal(res.level, 'overloaded');
  assert.ok(res.recommendedPages.includes('timer'));
  assert.ok(res.recommendedPages.includes('sports'));
  assert.ok(res.recommendedPages.includes('journal'));
});

test('countCompletedHabits includes both built-in and custom habits', () => {
  const entry = {
    ...createEmptyEntry('2026-12-30'),
    habits: { readBook: true, sleepOnTime: true, tidyDesk: false },
    customHabitsDone: { c1: true, c2: false },
  };
  assert.equal(countCompletedHabits(entry), 3);
});

test('calculateHabitStreak counts consecutive completed days', () => {
  const entries = {
    '2026-12-30': { ...createEmptyEntry('2026-12-30'), habits: { readBook: true } },
    '2026-12-29': { ...createEmptyEntry('2026-12-29'), habits: { readBook: true } },
    '2026-12-28': { ...createEmptyEntry('2026-12-28'), habits: { readBook: false } },
  };
  assert.equal(calculateHabitStreak(entries, 'readBook', '2026-12-30'), 2);
});

test('calculateTotals and buildWeeklyChartData include sport minutes and top mood', () => {
  const entries = {
    '2026-12-30': {
      ...createEmptyEntry('2026-12-30'),
      focusSessions: 2,
      focusMinutes: 52,
      sportMinutes: 35,
      breathingCycles: 5,
      socialHours: 2,
      mood: 'calm' as const,
    },
    '2026-12-29': {
      ...createEmptyEntry('2026-12-29'),
      socialHours: 4,
      sportMinutes: 20,
      mood: 'calm' as const,
    },
  };
  assert.equal(calculateAverageSocialHours(entries), 3);
  const totals = calculateTotals(entries);
  assert.equal(totals.totalMinutes, 52);
  assert.equal(totals.totalSportMinutes, 55);
  assert.equal(totals.topMood, 'calm');
  const chart = buildWeeklyChartData(entries, 'en', '2026-12-30');
  assert.equal(chart.length, 7);
  assert.equal(chart[6].sportMinutes, 35);
});

test('getBreathPhase supports calm-446, box-4444, and sleep-478 patterns', () => {
  assert.equal(getBreathPhase(2, 'calm-446').phase, 'inhale');
  assert.equal(getBreathPhase(10, 'calm-446').phase, 'exhale');
  assert.equal(getBreathPhase(14, 'box-4444').phase, 'hold');
  assert.equal(getBreathPhase(12, 'sleep-478').phase, 'exhale');
});
