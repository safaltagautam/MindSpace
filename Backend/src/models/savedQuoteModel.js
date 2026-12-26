import pool from "../config/db.js";

//  a user bookmarks quotes and adds a private note.
// ON DELETE CASCADE means deleting a user (or an admin deleting the quote)
// automatically removes the bookmark. UNIQUE stops saving the same quote twice.
export async function createSavedQuotesTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS saved_quotes (
id SERIAL PRIMARY KEY,
user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
quote_id INTEGER NOT NULL REFERENCES quotes(id) ON DELETE CASCADE,
note VARCHAR(300) NOT NULL DEFAULT '',
created_at TIMESTAMP NOT NULL DEFAULT NOW(),
UNIQUE (user_id, quote_id)
)
`);
}

// Joined with quotes so the page can show the quote text without a second request.
const SELECT_JOINED = `SELECT s.id, s.quote_id, s.note, s.created_at,
q.quote_text, q.author
FROM saved_quotes s
JOIN quotes q ON q.id = s.quote_id`;

export async function findSavedQuotes(userId) {
  const result = await pool.query(
    `${SELECT_JOINED}
WHERE s.user_id = $1
ORDER BY s.created_at DESC, s.id DESC`,
    [userId],
  );
  return result.rows;
}

export async function findSavedQuoteById(id, userId) {
  const result = await pool.query(
    `${SELECT_JOINED} WHERE s.id = $1 AND s.user_id = $2`,
    [id, userId],
  );
  return result.rows[0];
}

export async function insertSavedQuote(userId, quoteId, note) {
  const result = await pool.query(
    `INSERT INTO saved_quotes (user_id, quote_id, note)
VALUES ($1, $2, $3)
RETURNING id`,
    [userId, quoteId, note],
  );
  // Re-read with the join so the response has the same shape as the list.
  return findSavedQuoteById(result.rows[0].id, userId);
}

export async function updateSavedQuoteNote(id, userId, note) {
  const result = await pool.query(
    "UPDATE saved_quotes SET note = $1 WHERE id = $2 AND user_id = $3 RETURNING id",
    [note, id, userId],
  );
  if (!result.rows[0]) return undefined;
  return findSavedQuoteById(id, userId);
}

export async function removeSavedQuote(id, userId) {
  const result = await pool.query(
    "DELETE FROM saved_quotes WHERE id = $1 AND user_id = $2 RETURNING id, quote_id",
    [id, userId],
  );
  return result.rows[0];
}
