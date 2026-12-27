import { AppError } from "../utils/AppError.js";
import { getId } from "../utils/getId.js";
import { validateJournal, isValidDate } from "../utils/validator.js";
import { todayString } from "../utils/dates.js";
import { removeUpload, uploadPath } from "../utils/files.js";
import {
  findEntries,
  findEntryById,
  insertEntry,
  updateEntry,
  removeEntry,
  findEntryImagePath,
  setEntryImage,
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
  const id = getId(req);
  // Read the image path first: after the delete the row (and path) is gone.
  const imagePath = await findEntryImagePath(id, req.user.id);
  const entry = await removeEntry(id, req.user.id);
  if (!entry) {
    throw new AppError("Journal entry not found", 404);
  }
  await removeUpload(imagePath);
  res.json({ message: "Journal entry deleted", entry });
}


// Attaches a picture to an entry, or replaces the existing one.
export async function uploadEntryImage(req, res) {
  if (!req.file) {
    throw new AppError("Choose an image to upload", 400);
  }
  const newPath = `journal/${req.file.filename}`;
  try {
    const id = getId(req);
    const oldPath = await findEntryImagePath(id, req.user.id);
    const entry = await setEntryImage(id, req.user.id, newPath);
    if (!entry) {
      // Entry does not exist (or is not theirs): the saved file must go.
      throw new AppError("Journal entry not found", 404);
    }
    await removeUpload(oldPath);
    res.json({ message: "Image added to entry", entry });
  } catch (error) {
    await removeUpload(newPath);
    throw error;
  }
}

// DELETE /api/journal/:id/image
export async function deleteEntryImage(req, res) {
  const id = getId(req);
  const oldPath = await findEntryImagePath(id, req.user.id);
  const entry = await setEntryImage(id, req.user.id, null);
  if (!entry) {
    throw new AppError("Journal entry not found", 404);
  }
  await removeUpload(oldPath);
  res.json({ message: "Image removed from entry", entry });
}

// GET /api/journal/:id/image
// Journal pictures are private, so they are NOT served as public static
// files. This route checks ownership and then streams the file.
export async function getEntryImage(req, res) {
  const imagePath = await findEntryImagePath(getId(req), req.user.id);
  if (!imagePath) {
    throw new AppError("This entry has no image", 404);
  }
  res.setHeader("Cache-Control", "private, max-age=3600");
  res.sendFile(uploadPath(imagePath));
}
