import { AppError } from "../utils/AppError.js";
import { getId } from "../utils/getId.js";
import { removeUpload } from "../utils/files.js";
import { findUploadPaths } from "../models/userModel.js";
import { addDays, mondayOf, todayString } from "../utils/dates.js";
import { isValidDate, validateUserStatus } from "../utils/validator.js";
import {
  findOverview,
  findRecentSignups,
  findWeeklyAggregates,
  findEntriesPerDay,
  findUsers,
  findUserForAdmin,
  updateUserStatus,
  removeUser,
} from "../models/adminModel.js";

export async function getOverview(req, res) {
  const [overview, recentSignups] = await Promise.all([
    findOverview(),
    findRecentSignups(5),
  ]);
  res.json({ ...overview, recent_signups: recentSignups });
}

export async function getAdminWeeklyStats(req, res) {
  const { start } = req.query;
  if (start !== undefined && !isValidDate(start)) {
    throw new AppError("start must be a real date like 2026-12-07", 400);
  }
  const weekStart = start ?? mondayOf(todayString());
  const weekEnd = addDays(weekStart, 6);
  const [totals, perDay] = await Promise.all([
    findWeeklyAggregates(weekStart, weekEnd),
    findEntriesPerDay(weekStart, weekEnd),
  ]);
  const entriesByDate = new Map(perDay.map((row) => [row.date, row.entries]));
  const days = [];
  for (let i = 0; i < 7; i += 1) {
    const date = addDays(weekStart, i);
    days.push({ date, entries: entriesByDate.get(date) ?? 0 });
  }
  const averageWater =
    totals.water_users === 0
      ? null
      : Math.round((totals.total_glasses / totals.water_users / 7) * 10) / 10;
  res.json({
    start: weekStart,
    end: weekEnd,
    average_mood: totals.average_mood,
    average_water: averageWater,
    entries_written: totals.entries_written,
    days,
  });
}

export async function getUsers(req, res) {
  const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
  res.json(await findUsers(search || undefined));
}

export async function setUserStatus(req, res) {
  const id = getId(req);
  const error = validateUserStatus(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const target = await findUserForAdmin(id);
  if (!target) {
    throw new AppError("User not found", 404);
  }
  if (target.role === "admin") {
    throw new AppError("Admin accounts cannot be changed here", 403);
  }
  const user = await updateUserStatus(id, req.body.status);
  res.json({ message: "Status updated", user });
}

export async function deleteUserById(req, res) {
  const id = getId(req);
  const target = await findUserForAdmin(id);
  if (!target) {
    throw new AppError("User not found", 404);
  }
  if (target.role === "admin") {
    throw new AppError("Admin accounts cannot be deleted here", 403);
  }
  // Collect the user's uploaded files first, because the rows are gone after the delete.
  const files = await findUploadPaths(id);
  const user = await removeUser(id);
  await Promise.all(files.map(removeUpload));
  res.json({ message: "Account deleted", user });
}
