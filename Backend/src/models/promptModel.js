import pool from "../config/db.js";

//  admin-side CRUD: journal prompts written by the admin.
// Users see one published prompt per day on the journal page.
export async function createPromptsTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS journal_prompts (
id SERIAL PRIMARY KEY,
prompt_text VARCHAR(300) NOT NULL,
status VARCHAR(20) NOT NULL DEFAULT 'published'
CHECK (status IN ('published', 'draft')),
created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
created_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
  // Same prompt text cannot be added twice (case-insensitive).
  await pool.query(`
CREATE UNIQUE INDEX IF NOT EXISTS journal_prompts_text_unique
ON journal_prompts (LOWER(prompt_text))
`);
}

// Adds a few starter prompts the first time, so the journal page is never empty.
export async function seedPrompts() {
  const result = await pool.query("SELECT COUNT(*)::int AS count FROM journal_prompts");
  if (result.rows[0].count === 0) {
    await pool.query(
      `INSERT INTO journal_prompts (prompt_text) VALUES ($1), ($2), ($3)`,
      [
        "What is one small thing that made you smile today?",
        "What felt heavy today, and what could make it lighter?",
        "Who or what are you grateful for right now?",
      ],
    );
  }
}

const COLUMNS = "id, prompt_text, status, created_by, created_at";

export async function findPrompts({ search, status } = {}) {
  const conditions = [];
  const values = [];
  if (typeof search === "string" && search.trim()) {
    values.push(`%${search.trim().toLowerCase()}%`);
    conditions.push(`LOWER(prompt_text) LIKE $${values.length}`);
  }
  if (status) {
    values.push(status);
    conditions.push(`status = $${values.length}`);
  }
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const result = await pool.query(
    `SELECT ${COLUMNS} FROM journal_prompts ${where} ORDER BY created_at DESC, id DESC`,
    values,
  );
  return result.rows;
}

export async function findPromptById(id) {
  const result = await pool.query(
    `SELECT ${COLUMNS} FROM journal_prompts WHERE id = $1`,
    [id],
  );
  return result.rows[0];
}

export async function insertPrompt(promptText, status, createdBy) {
  const result = await pool.query(
    `INSERT INTO journal_prompts (prompt_text, status, created_by)
VALUES ($1, $2, $3)
RETURNING ${COLUMNS}`,
    [promptText, status, createdBy],
  );
  return result.rows[0];
}

export async function updatePrompt(id, { prompt_text, status }) {
  const result = await pool.query(
    `UPDATE journal_prompts SET
prompt_text = COALESCE($1, prompt_text),
status = COALESCE($2, status)
WHERE id = $3
RETURNING ${COLUMNS}`,
    [prompt_text ?? null, status ?? null, id],
  );
  return result.rows[0];
}

export async function removePrompt(id) {
  const result = await pool.query(
    `DELETE FROM journal_prompts WHERE id = $1 RETURNING ${COLUMNS}`,
    [id],
  );
  return result.rows[0];
}

// Selects the daily prompt in order.
// Everyone sees the same prompt on the same day.
export async function findPromptForDay(dayNumber) {
  const result = await pool.query(
    `SELECT ${COLUMNS} FROM journal_prompts WHERE status = 'published' ORDER BY id`,
  );
  if (result.rows.length === 0) {
    return undefined;
  }
  return result.rows[dayNumber % result.rows.length];
}
