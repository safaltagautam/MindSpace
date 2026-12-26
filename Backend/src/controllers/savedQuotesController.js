import { AppError } from "../utils/AppError.js";
import { getId } from "../utils/getId.js";
import { validateSavedQuote } from "../utils/validator.js";
import { findQuoteById } from "../models/quoteModel.js";
import {
  findSavedQuotes,
  findSavedQuoteById,
  insertSavedQuote,
  updateSavedQuoteNote,
  removeSavedQuote,
} from "../models/savedQuoteModel.js";

//  every quote the logged in user bookmarked
export async function getSavedQuotes(req, res) {
  res.json(await findSavedQuotes(req.user.id));
}

// GET /api/saved-quotes/:id
export async function getSavedQuoteById(req, res) {
  const saved = await findSavedQuoteById(getId(req), req.user.id);
  if (!saved) {
    throw new AppError("Saved quote not found", 404);
  }
  res.json(saved);
}

// POST /api/saved-quotes  body: { quote_id, note? }
export async function createSavedQuote(req, res) {
  const error = validateSavedQuote(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  // Only published quotes can be saved (drafts are admin-only).
  const quote = await findQuoteById(req.body.quote_id);
  if (!quote || quote.status !== "published") {
    throw new AppError("Quote not found", 404);
  }
  // A duplicate hits the UNIQUE rule and errorHandler turns it into a 409.
  const saved = await insertSavedQuote(
    req.user.id,
    quote.id,
    (req.body.note ?? "").trim(),
  );
  res.status(201).json(saved);
}


export async function updateSavedQuote(req, res) {
  const id = getId(req);
  const error = validateSavedQuote(req.body, true);
  if (error) {
    throw new AppError(error, 400);
  }
  const saved = await updateSavedQuoteNote(id, req.user.id, req.body.note.trim());
  if (!saved) {
    throw new AppError("Saved quote not found", 404);
  }
  res.json(saved);
}


export async function deleteSavedQuote(req, res) {
  const removed = await removeSavedQuote(getId(req), req.user.id);
  if (!removed) {
    throw new AppError("Saved quote not found", 404);
  }
  res.json({ message: "Quote removed from your saved list", saved: removed });
}
