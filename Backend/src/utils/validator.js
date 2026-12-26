const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const ROLES = ["user", "admin"];

export function validateRegister(body) {
  const { name, email, password, confirmPassword, role } = body ?? {};
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return "Name, email and password are required";
  }
  if (name.trim().length < 2) {
    return "Name must be at least 2 characters";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }
  if (confirmPassword !== undefined && confirmPassword !== password) {
    return "Passwords do not match";
  }
  if (role !== undefined && !ROLES.includes(role)) {
    return "Role must be user or admin";
  }
  return null;
}

export function validateLogin(body) {
  const { email, password, role } = body ?? {};
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return "Email and password are required";
  }
  if (role !== undefined && !ROLES.includes(role)) {
    return "Role must be user or admin";
  }
  return null;
}

export function validateHabit(body) {
  const { habit_name } = body ?? {};
  if (typeof habit_name !== "string") {
    return "Habit name is required";
  }
  const length = habit_name.trim().length;
  if (length < 2 || length > 100) {
    return "Habit name must be 2 to 100 characters";
  }
  return null;
}


const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
export const THEMES = ["day", "night"];
export const AMBIENCES = ["soft-cream", "sage-calm", "lavender-hush"];
export const PRIORITIES = ["low", "medium", "high"];
export const GOAL_STATUSES = ["pending", "done"];

export function isValidDate(value) {
  if (typeof value !== "string" || !DATE_REGEX.test(value)) {
    return false;
  }
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function validateHabitLog(body) {
  const { log_date, is_done } = body ?? {};
  if (log_date !== undefined && !isValidDate(log_date)) {
    return "log_date must be a real date like 2026-12-09";
  }
  if (is_done !== undefined && typeof is_done !== "boolean") {
    return "is_done must be true or false";
  }
  return null;
}

export function validateJournal(body, isUpdate = false) {
  const { entry_date, mood, gratitude_note, journal_text } = body ?? {};
  if (!isUpdate && mood === undefined) {
    return "Mood is required (1 to 5)";
  }
  if (mood !== undefined && (!Number.isInteger(mood) || mood < 1 || mood > 5)) {
    return "Mood must be a whole number from 1 to 5";
  }
  if (entry_date !== undefined && !isValidDate(entry_date)) {
    return "entry_date must be a real date like 2026-12-09";
  }
  if (
    gratitude_note !== undefined &&
    (typeof gratitude_note !== "string" || gratitude_note.length > 1000)
  ) {
    return "Gratitude note must be text up to 1000 characters";
  }
  if (
    journal_text !== undefined &&
    (typeof journal_text !== "string" || journal_text.length > 5000)
  ) {
    return "Journal text must be text up to 5000 characters";
  }
  return null;
}

export function validateGoal(body, isUpdate = false) {
  const { title, priority, goal_date, status } = body ?? {};
  if (!isUpdate && typeof title !== "string") {
    return "Goal title is required";
  }
  if (title !== undefined) {
    const length = typeof title === "string" ? title.trim().length : 0;
    if (length < 2 || length > 150) {
      return "Goal title must be 2 to 150 characters";
    }
  }
  if (priority !== undefined && !PRIORITIES.includes(priority)) {
    return "Priority must be low, medium or high";
  }
  if (goal_date !== undefined && !isValidDate(goal_date)) {
    return "goal_date must be a real date like 2026-12-09";
  }
  if (status !== undefined && !GOAL_STATUSES.includes(status)) {
    return "Status must be pending or done";
  }
  return null;
}

export function validateProfile(body) {
  const { name, theme_mode, ambience, daily_water_target } = body ?? {};
  if (
    name === undefined &&
    theme_mode === undefined &&
    ambience === undefined &&
    daily_water_target === undefined
  ) {
    return "Send at least one of: name, theme_mode, ambience, daily_water_target";
  }
  if (name !== undefined && (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100)) {
    return "Name must be 2 to 100 characters";
  }
  if (theme_mode !== undefined && !THEMES.includes(theme_mode)) {
    return "theme_mode must be day or night";
  }
  if (ambience !== undefined && !AMBIENCES.includes(ambience)) {
    return "ambience must be soft-cream, sage-calm or lavender-hush";
  }
  if (
    daily_water_target !== undefined &&
    (!Number.isInteger(daily_water_target) || daily_water_target < 1 || daily_water_target > 30)
  ) {
    return "daily_water_target must be a whole number from 1 to 30";
  }
  return null;
}

export const AUDIENCES = ["all", "active"];
export const QUOTE_STATUSES = ["published", "draft"];
export const USER_STATUSES = ["active", "reported"];

export function validateWater(body, isUpdate = false) {
  const { glasses, log_date } = body ?? {};
  if (isUpdate && glasses === undefined) {
    return "Glasses is required";
  }
  if (glasses !== undefined && (!Number.isInteger(glasses) || glasses < 1 || glasses > 30)) {
    return "Glasses must be a whole number from 1 to 30";
  }
  if (log_date !== undefined && !isValidDate(log_date)) {
    return "log_date must be a real date like 2026-12-09";
  }
  return null;
}

export function validateQuote(body, isUpdate = false) {
  const { quote_text, author, audience, status } = body ?? {};
  if (!isUpdate && typeof quote_text !== "string") {
    return "Quote text is required";
  }
  if (quote_text !== undefined) {
    const length = typeof quote_text === "string" ? quote_text.trim().length : 0;
    if (length < 5 || length > 500) {
      return "Quote must be 5 to 500 characters";
    }
  }
  if (author !== undefined && (typeof author !== "string" || author.trim().length > 100)) {
    return "Author must be text up to 100 characters";
  }
  if (audience !== undefined && !AUDIENCES.includes(audience)) {
    return "Audience must be all or active";
  }
  if (status !== undefined && !QUOTE_STATUSES.includes(status)) {
    return "Status must be published or draft";
  }
  return null;
}

export function validateUserStatus(body) {
  const { status } = body ?? {};
  if (!USER_STATUSES.includes(status)) {
    return "Status must be active or reported";
  }
  return null;
}

// Saved quotes : a user bookmarks a published quote and can add a personal note.
export function validateSavedQuote(body, isUpdate = false) {
  const { quote_id, note } = body ?? {};
  if (!isUpdate && !Number.isInteger(quote_id)) {
    return "quote_id is required and must be a whole number";
  }
  if (isUpdate && note === undefined) {
    return "Note is required";
  }
  if (note !== undefined && (typeof note !== "string" || note.trim().length > 300)) {
    return "Note must be text up to 300 characters";
  }
  return null;
}

// Journal prompts : short questions the admin writes for the journal page.
export function validatePrompt(body, isUpdate = false) {
  const { prompt_text, status } = body ?? {};
  if (!isUpdate && typeof prompt_text !== "string") {
    return "Prompt text is required";
  }
  if (prompt_text !== undefined) {
    const length = typeof prompt_text === "string" ? prompt_text.trim().length : 0;
    if (length < 5 || length > 300) {
      return "Prompt must be 5 to 300 characters";
    }
  }
  if (status !== undefined && !QUOTE_STATUSES.includes(status)) {
    return "Status must be published or draft";
  }
  return null;
}
