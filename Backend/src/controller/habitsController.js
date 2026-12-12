import { habits, generateId } from "../data/habitsdata.js";
import { AppError } from "../utils/AppError.js";
import { validateHabit } from "../utils/validator.js";


function findOwnHabit(req) {
  const id = Number(req.params.id);
  return habits.find((h) => h.id === id && h.user_id === req.user.id);
}

export function getHabits(req, res) {
  const { search } = req.query;
  let own = habits.filter((h) => h.user_id === req.user.id);

  if (search) {
    own = own.filter((h) =>
      h.habit_name.toLowerCase().includes(String(search).toLowerCase()),
    );
  }

  res.json(own);
}

export function getHabitById(req, res) {
  const habit = findOwnHabit(req);

  if (!habit) {
    throw new AppError("Habit not found", 404);
  }

  res.json(habit);
}

export function createHabit(req, res) {
  const error = validateHabit(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const newHabit = {
    id: generateId(),
    user_id: req.user.id,
    habit_name: req.body.habit_name.trim(),
  };
  habits.push(newHabit);
  res.status(201).json(newHabit);
}

export function updateHabit(req, res) {
  const habit = findOwnHabit(req);

  if (!habit) {
    throw new AppError("Habit not found", 404);
  }

  const error = validateHabit(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  habit.habit_name = req.body.habit_name.trim();
  res.json(habit);
}

export function deleteHabit(req, res) {
  const habit = findOwnHabit(req);

  if (!habit) {
    throw new AppError("Habit not found", 404);
  }

  habits.splice(habits.indexOf(habit), 1);
  res.json({ message: "Habit deleted", habit });
}
