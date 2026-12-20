import { AppError } from "../utils/AppError.js";
import { isValidDate } from "../utils/validator.js";
import { addDays, mondayOf, todayString } from "../utils/dates.js";
import { findHabitsWithLogs } from "../models/habitModel.js";
import {
  findEntryDates,
  findUserTotals,
  findDailyMoods,
  findDailyWater,
} from "../models/statsModel.js";

function average(numbers) {
  if (numbers.length === 0) {
    return null;
  }
  const total = numbers.reduce((sum, value) => sum + value, 0);
  return Math.round((total / numbers.length) * 10) / 10;
}

function habitCompletion(habits) {
  const possible = habits.length * 7;
  const done = habits.reduce(
    (total, habit) => total + habit.logs.filter((log) => log.is_done).length,
    0,
  );
  return possible === 0 ? 0 : Math.round((done / possible) * 100);
}

function countStreak(entryDates) {
  const dates = new Set(entryDates);
  const today = todayString();
  let day = dates.has(today) ? today : addDays(today, -1);
  let streak = 0;
  while (dates.has(day)) {
    streak += 1;
    day = addDays(day, -1);
  }
  return streak;
}

export async function getSummary(req, res) {
  const userId = req.user.id;
  const weekStart = mondayOf(todayString());
  const [entryDates, totals, habits] = await Promise.all([
    findEntryDates(userId),
    findUserTotals(userId),
    findHabitsWithLogs(userId, weekStart, addDays(weekStart, 6)),
  ]);
  res.json({
    total_entries: totals.total_entries,
    total_habits: totals.total_habits,
    average_mood: totals.average_mood,
    streak: countStreak(entryDates),
    weekly_habit_percent: habitCompletion(habits),
    daily_water_target: req.user.daily_water_target,
  });
}

export async function getWeeklyStats(req, res) {
  const { start } = req.query;
  if (start !== undefined && !isValidDate(start)) {
    throw new AppError("start must be a real date like 2026-12-07", 400);
  }
  const userId = req.user.id;
  const weekStart = start ?? mondayOf(todayString());
  const weekEnd = addDays(weekStart, 6);

  const [moods, water, habits] = await Promise.all([
    findDailyMoods(userId, weekStart, weekEnd),
    findDailyWater(userId, weekStart, weekEnd),
    findHabitsWithLogs(userId, weekStart, weekEnd),
  ]);

  const moodByDate = new Map(moods.map((row) => [row.date, row.mood]));
  const waterByDate = new Map(water.map((row) => [row.date, row.glasses]));

  const days = [];
  for (let i = 0; i < 7; i += 1) {
    const date = addDays(weekStart, i);
    days.push({
      date,
      glasses: waterByDate.get(date) ?? 0,
      mood: moodByDate.get(date) ?? null,
    });
  }

  const highWaterMoods = days
    .filter((day) => day.glasses >= 6 && day.mood !== null)
    .map((day) => day.mood);
  const otherMoods = days
    .filter((day) => day.glasses < 6 && day.mood !== null)
    .map((day) => day.mood);

  res.json({
    start: weekStart,
    end: weekEnd,
    average_mood: average(moods.map((row) => row.mood)),
    average_water: average(days.map((day) => day.glasses)),
    habits_done_percent: habitCompletion(habits),
    days,
    insight: {
      high_water_mood: average(highWaterMoods),
      other_mood: average(otherMoods),
    },
  });
}
