import { AppError } from "../utils/AppError.js";
import { getId } from "../utils/getId.js";
import {
  validateGoal,
  isValidDate,
  GOAL_STATUSES,
} from "../utils/validator.js";
import {
  findGoals,
  findGoalById,
  insertGoal,
  updateGoal,
  removeGoal,
} from "../models/goalModel.js";

export async function getGoals(req, res) {
  const { date, status } = req.query;
  if (date !== undefined && !isValidDate(date)) {
    throw new AppError("date must be a real date like 2026-12-09", 400);
  }
  if (status !== undefined && !GOAL_STATUSES.includes(status)) {
    throw new AppError("status must be pending or done", 400);
  }
  res.json(await findGoals(req.user.id, { date, status }));
}

export async function getGoalById(req, res) {
  const goal = await findGoalById(getId(req), req.user.id);
  if (!goal) {
    throw new AppError("Goal not found", 404);
  }
  res.json(goal);
}

export async function createGoal(req, res) {
  const error = validateGoal(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const { title, priority, goal_date, status } = req.body;
  const goal = await insertGoal(req.user.id, title.trim(), priority, goal_date, status);
  res.status(201).json(goal);
}

export async function updateGoalById(req, res) {
  const id = getId(req);
  const error = validateGoal(req.body, true);
  if (error) {
    throw new AppError(error, 400);
  }
  const data = { ...(req.body ?? {}) };
  if (typeof data.title === "string") {
    data.title = data.title.trim();
  }
  const goal = await updateGoal(id, req.user.id, data);
  if (!goal) {
    throw new AppError("Goal not found", 404);
  }
  res.json(goal);
}

export async function deleteGoal(req, res) {
  const goal = await removeGoal(getId(req), req.user.id);
  if (!goal) {
    throw new AppError("Goal not found", 404);
  }
  res.json({ message: "Goal deleted", goal });
}
