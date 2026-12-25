import { AppError } from "../utils/AppError.js";
import { getId } from "../utils/getId.js";
import { todayString } from "../utils/dates.js";
import { validateWater, isValidDate } from "../utils/validator.js";
import {
  findWaterLogs,
  findWaterLogById,
  insertWaterLog,
  updateWaterLog,
  removeWaterLog,
} from "../models/waterModel.js";

export async function getWaterLogs(req, res) {
  const { date } = req.query;
  if (date !== undefined && !isValidDate(date)) {
    throw new AppError("date must be a real date like 2026-12-09", 400);
  }
  const logDate = date ?? todayString();
  const logs = await findWaterLogs(req.user.id, logDate);
  const total = logs.reduce((sum, log) => sum + log.glasses, 0);
  res.json({
    date: logDate,
    target: req.user.daily_water_target,
    total,
    logs,
  });
}

export async function getWaterLogById(req, res) {
  const log = await findWaterLogById(getId(req), req.user.id);
  if (!log) {
    throw new AppError("Water log not found", 404);
  }
  res.json(log);
}

export async function createWaterLog(req, res) {
  const error = validateWater(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const glasses = req.body.glasses ?? 1;
  const logDate = req.body.log_date ?? todayString();
  const log = await insertWaterLog(req.user.id, logDate, glasses);
  res.status(201).json(log);
}

export async function updateWaterLogById(req, res) {
  const id = getId(req);
  const error = validateWater(req.body, true);
  if (error) {
    throw new AppError(error, 400);
  }
  const log = await updateWaterLog(id, req.user.id, req.body.glasses);
  if (!log) {
    throw new AppError("Water log not found", 404);
  }
  res.json(log);
}

export async function deleteWaterLog(req, res) {
  const log = await removeWaterLog(getId(req), req.user.id);
  if (!log) {
    throw new AppError("Water log not found", 404);
  }
  res.json({ message: "Water log deleted", log });
}
