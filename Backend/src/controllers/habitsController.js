import { AppError } from "../utils/AppError.js";
import { getId } from "../utils/getId.js";
import { validateHabit, validateHabitLog, isValidDate } from "../utils/validator.js";
import { todayString, addDays, mondayOf } from "../utils/dates.js";
import {
  findHabits,
  findHabitById,
  insertHabit,
  updateHabitName,
  removeHabit,
  upsertHabitLog,
  findHabitsWithLogs,
} from "../models/habitModel.js";



export async function getHabits(req, res) {
  const search = typeof req.query.search === "string" ? req.query.search : undefined;
  res.json(await findHabits(req.user.id, search));
}


export async function getHabitsWeek(req, res) {
  const { start } = req.query;
  if (start !== undefined && !isValidDate(start)) {
    throw new AppError("start must be a real date like 2026-12-07", 400);
  }
  const weekStart = start ?? mondayOf(todayString());
  const weekEnd = addDays(weekStart, 6);

  const habits = await findHabitsWithLogs(req.user.id, weekStart, weekEnd);
  const possible = habits.length * 7;
  const done = habits.reduce(
    (total, habit) => total + habit.logs.filter((log) => log.is_done).length,
    0,
  );

  res.json({
    start: weekStart,
    end: weekEnd,
    completion_percent: possible === 0 ? 0 : Math.round((done / possible) * 100),
    habits,
  });
}

export async function getHabitById(req, res) {
  const habit = await findHabitById(getId(req), req.user.id);
  if (!habit) {
    throw new AppError("Habit not found", 404);
  }
  res.json(habit);
}

export async function createHabit(req, res) {
  const error = validateHabit(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const habit = await insertHabit(req.user.id, req.body.habit_name.trim());
  res.status(201).json(habit);
}

export async function updateHabit(req, res) {
  const id = getId(req);
  const error = validateHabit(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const habit = await updateHabitName(id, req.user.id, req.body.habit_name.trim());
  if (!habit) {
    throw new AppError("Habit not found", 404);
  }
  res.json(habit);
}

export async function deleteHabit(req, res) {
  const habit = await removeHabit(getId(req), req.user.id);
  if (!habit) {
    throw new AppError("Habit not found", 404);
  }
  res.json({ message: "Habit deleted", habit });
}


export async function logHabit(req, res) {
  const id = getId(req);
  const error = validateHabitLog(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const habit = await findHabitById(id, req.user.id);
  if (!habit) {
    throw new AppError("Habit not found", 404);
  }
  const logDate = req.body?.log_date ?? todayString();
  const isDone = req.body?.is_done ?? true;
  const log = await upsertHabitLog(id, logDate, isDone);
  res.json(log);
}
