import { AppError } from "../utils/AppError.js";
import { getId } from "../utils/getId.js";
import { validateJournal, isValidDate } from "../utils/validator.js";
import { todayString } from "../utils/dates.js";
import {
  findEntries,
  findEntryById,
  insertEntry,
  updateEntry,
  removeEntry,
} from "../models/journalModel.js";

export async function getEntries(req, res) {
  const { search, from, to } = req.query;
  if (from !== undefined && !isValidDate(from)) {
    throw new AppError("from must be a real date like 2026-12-01", 400);
  }
  if (to !== undefined && !isValidDate(to)) {
    throw new AppError("to must be a real date like 2026-12-31", 400);
  }
  const entries = await findEntries(req.user.id, {
    search: typeof search === "string" ? search : undefined,
    from,
    to,
  });
  res.json(entries);
}

export async function getEntryById(req, res) {
  const entry = await findEntryById(getId(req), req.user.id);
  if (!entry) {
    throw new AppError("Journal entry not found", 404);
  }
  res.json(entry);
}


export async function createEntry(req, res) {
  const error = validateJournal(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const { entry_date, mood, gratitude_note, journal_text } = req.body;
  const entry = await insertEntry(
    req.user.id,
    entry_date ?? todayString(),
    mood,
    gratitude_note ?? "",
    journal_text ?? "",
  );
  res.status(201).json(entry);
}

export async function updateEntryById(req, res) {
  const id = getId(req);
  const error = validateJournal(req.body, true);
  if (error) {
    throw new AppError(error, 400);
  }
  const entry = await updateEntry(id, req.user.id, req.body ?? {});
  if (!entry) {
    throw new AppError("Journal entry not found", 404);
  }
  res.json(entry);
}

export async function deleteEntry(req, res) {
  const entry = await removeEntry(getId(req), req.user.id);
  if (!entry) {
    throw new AppError("Journal entry not found", 404);
  }
  res.json({ message: "Journal entry deleted", entry });
}
