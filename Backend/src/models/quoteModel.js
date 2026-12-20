import pool from "../config/db.js";

export async function createQuotesTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS quotes (
id SERIAL PRIMARY KEY,
quote_text VARCHAR(500) NOT NULL,
author VARCHAR(100) NOT NULL DEFAULT '',
audience VARCHAR(20) NOT NULL DEFAULT 'all'
CHECK (audience IN ('all', 'active')),
status VARCHAR(20) NOT NULL DEFAULT 'published'
CHECK (status IN ('published', 'draft')),
created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
created_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
  await pool.query(`
CREATE UNIQUE INDEX IF NOT EXISTS quotes_text_unique
ON quotes (LOWER(quote_text))
`);
}

export async function seedQuotes() {
  const result = await pool.query("SELECT COUNT(*)::int AS count FROM quotes");
  if (result.rows[0].count === 0) {
    await pool.query(
      `INSERT INTO quotes (quote_text, author, audience, status) VALUES
($1, $2, 'all', 'published'),
($3, $4, 'all', 'published'),
($5, $6, 'all', 'published')`,
      [
        "Small steps, taken daily, still count.",
        "MindSpace Team",
        "Be gentle with yourself. You are doing your best.",
        "MindSpace Team",
        "One glass of water, one deep breath, one good moment.",
        "MindSpace Team",
      ],
    );
  }
}

const COLUMNS = "id, quote_text, author, audience, status, created_by, created_at";

export async function findQuotes({ search, audience, status } = {}) {
  const conditions = [];
  const values = [];
  if (typeof search === "string" && search.trim()) {
    values.push(`%${search.trim().toLowerCase()}%`);
    conditions.push(
      `(LOWER(quote_text) LIKE $${values.length} OR LOWER(author) LIKE $${values.length})`,
    );
  }
  if (audience) {
    values.push(audience);
    conditions.push(`audience = $${values.length}`);
  }
  if (status) {
    values.push(status);
    conditions.push(`status = $${values.length}`);
  }
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const result = await pool.query(
    `SELECT ${COLUMNS} FROM quotes ${where} ORDER BY created_at DESC, id DESC`,
    values,
  );
  return result.rows;
}

export async function findQuoteById(id) {
  const result = await pool.query(
    `SELECT ${COLUMNS} FROM quotes WHERE id = $1`,
    [id],
  );
  return result.rows[0];
}

export async function insertQuote(quoteText, author, audience, status, createdBy) {
  const result = await pool.query(
    `INSERT INTO quotes (quote_text, author, audience, status, created_by)
VALUES ($1, $2, $3, $4, $5)
RETURNING ${COLUMNS}`,
    [quoteText, author, audience, status, createdBy],
  );
  return result.rows[0];
}

export async function updateQuote(id, { quote_text, author, audience, status }) {
  const result = await pool.query(
    `UPDATE quotes SET
quote_text = COALESCE($1, quote_text),
author = COALESCE($2, author),
audience = COALESCE($3, audience),
status = COALESCE($4, status)
WHERE id = $5
RETURNING ${COLUMNS}`,
    [quote_text ?? null, author ?? null, audience ?? null, status ?? null, id],
  );
  return result.rows[0];
}

export async function removeQuote(id) {
  const result = await pool.query(
    `DELETE FROM quotes WHERE id = $1 RETURNING ${COLUMNS}`,
    [id],
  );
  return result.rows[0];
}

export async function findQuoteForUser(userId, dayNumber) {
  const result = await pool.query(
    `SELECT ${COLUMNS} FROM quotes
WHERE status = 'published'
AND (
  audience = 'all'
  OR EXISTS (
    SELECT 1 FROM journal_entries j
    WHERE j.user_id = $1 AND j.entry_date >= CURRENT_DATE - 7
  )
)
ORDER BY id`,
    [userId],
  );
  if (result.rows.length === 0) {
    return undefined;
  }
  return result.rows[dayNumber % result.rows.length];
}
