import { AppError } from "../utils/AppError.js";
import { getId } from "../utils/getId.js";
import { validatePrompt, QUOTE_STATUSES } from "../utils/validator.js";
import {
  findPrompts,
  findPromptById,
  insertPrompt,
  updatePrompt,
  removePrompt,
  findPromptForDay,
} from "../models/promptModel.js";


export async function getPromptOfTheDay(req, res) {
  const dayNumber = Math.floor(Date.now() / 86400000);
  const prompt = await findPromptForDay(dayNumber);
  res.json({ prompt: prompt ?? null });
}


export async function getPrompts(req, res) {
  const { search, status } = req.query;
  if (status !== undefined && !QUOTE_STATUSES.includes(status)) {
    throw new AppError("status must be published or draft", 400);
  }
  res.json(await findPrompts({ search, status }));
}

// GET /api/prompts/:id  (admin)
export async function getPromptById(req, res) {
  const prompt = await findPromptById(getId(req));
  if (!prompt) {
    throw new AppError("Prompt not found", 404);
  }
  res.json(prompt);
}


export async function createPrompt(req, res) {
  const error = validatePrompt(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const prompt = await insertPrompt(
    req.body.prompt_text.trim(),
    req.body.status ?? "published",
    req.user.id,
  );
  res.status(201).json(prompt);
}


export async function updatePromptById(req, res) {
  const id = getId(req);
  const error = validatePrompt(req.body, true);
  if (error) {
    throw new AppError(error, 400);
  }
  const data = { ...req.body };
  if (typeof data.prompt_text === "string") {
    data.prompt_text = data.prompt_text.trim();
  }
  const prompt = await updatePrompt(id, data);
  if (!prompt) {
    throw new AppError("Prompt not found", 404);
  }
  res.json(prompt);
}

// DELETE /api/prompts/:id  (admin)
export async function deletePrompt(req, res) {
  const prompt = await removePrompt(getId(req));
  if (!prompt) {
    throw new AppError("Prompt not found", 404);
  }
  res.json({ message: "Prompt deleted", prompt });
}
