import { AppError } from "../utils/AppError.js";
import { getId } from "../utils/getId.js";
import { validateQuote, AUDIENCES, QUOTE_STATUSES } from "../utils/validator.js";
import {
  findQuotes,
  findQuoteById,
  insertQuote,
  updateQuote,
  removeQuote,
  findQuoteForUser,
} from "../models/quoteModel.js";

export async function getQuoteOfTheDay(req, res) {
  const dayNumber = Math.floor(Date.now() / 86400000);
  const quote = await findQuoteForUser(req.user.id, dayNumber);
  res.json({ quote: quote ?? null });
}

export async function getQuotes(req, res) {
  const { search, audience, status } = req.query;
  if (audience !== undefined && !AUDIENCES.includes(audience)) {
    throw new AppError("audience must be all or active", 400);
  }
  if (status !== undefined && !QUOTE_STATUSES.includes(status)) {
    throw new AppError("status must be published or draft", 400);
  }
  const isAdmin = req.user.role === "admin";
  res.json(
    await findQuotes({
      search,
      audience,
      status: isAdmin ? status : "published",
    }),
  );
}

export async function getQuoteById(req, res) {
  const quote = await findQuoteById(getId(req));
  if (!quote || (req.user.role !== "admin" && quote.status !== "published")) {
    throw new AppError("Quote not found", 404);
  }
  res.json(quote);
}

export async function createQuote(req, res) {
  const error = validateQuote(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const { quote_text, author, audience, status } = req.body;
  const quote = await insertQuote(
    quote_text.trim(),
    (author ?? "").trim(),
    audience ?? "all",
    status ?? "published",
    req.user.id,
  );
  res.status(201).json(quote);
}

export async function updateQuoteById(req, res) {
  const id = getId(req);
  const error = validateQuote(req.body, true);
  if (error) {
    throw new AppError(error, 400);
  }
  const data = { ...req.body };
  if (typeof data.quote_text === "string") {
    data.quote_text = data.quote_text.trim();
  }
  if (typeof data.author === "string") {
    data.author = data.author.trim();
  }
  const quote = await updateQuote(id, data);
  if (!quote) {
    throw new AppError("Quote not found", 404);
  }
  res.json(quote);
}

export async function deleteQuote(req, res) {
  const quote = await removeQuote(getId(req));
  if (!quote) {
    throw new AppError("Quote not found", 404);
  }
  res.json({ message: "Quote deleted", quote });
}
