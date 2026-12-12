import pool from "../config/db.js";


export async function createJournalTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS journal_entries (
id SERIAL PRIMARY KEY,
user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
entry_date DATE NOT NULL DEFAULT CURRENT_DATE,
mood INTEGER NOT NULL CHECK (mood BETWEEN 1 AND 5),
gratitude_note TEXT NOT NULL DEFAULT '',
journal_text TEXT NOT NULL DEFAULT '',
UNIQUE (user_id, entry_date)
)
`);
}

const COLUMNS = "id, user_id, entry_date, mood, gratitude_note, journal_text";

export async function findEntries(userId, { search, from, to }) {
  const conditions = ["user_id = $1"];
  const values = [userId];
  if (search) {
    values.push(search);
    conditions.push(
      `(journal_text ILIKE '%' || $${values.length} || '%' OR gratitude_note ILIKE '%' || $${values.length} || '%')`,
    );
  }
  if (from) {
    values.push(from);
    conditions.push(`entry_date >= $${values.length}`);
  }
  if (to) {
    values.push(to);
    conditions.push(`entry_date <= $${values.length}`);
  }
  const result = await pool.query(
    `SELECT ${COLUMNS} FROM journal_entries
WHERE ${conditions.join(" AND ")}
ORDER BY entry_date DESC`,
    values,
  );
  return result.rows;
}

export async function findEntryById(id, userId) {
  const result = await pool.query(
    `SELECT ${COLUMNS} FROM journal_entries WHERE id = $1 AND user_id = $2`,
    [id, userId],
  );
  return result.rows[0];
}

export async function insertEntry(userId, entryDate, mood, gratitudeNote, journalText) {
  const result = await pool.query(
    `INSERT INTO journal_entries (user_id, entry_date, mood, gratitude_note, journal_text)
VALUES ($1, $2, $3, $4, $5)
RETURNING ${COLUMNS}`,
    [userId, entryDate, mood, gratitudeNote, journalText],
  );
  return result.rows[0];
}


export async function updateEntry(id, userId, { entry_date, mood, gratitude_note, journal_text }) {
  const result = await pool.query(
    `UPDATE journal_entries SET
entry_date = COALESCE($1, entry_date),
mood = COALESCE($2, mood),
gratitude_note = COALESCE($3, gratitude_note),
journal_text = COALESCE($4, journal_text)
WHERE id = $5 AND user_id = $6
RETURNING ${COLUMNS}`,
    [entry_date ?? null, mood ?? null, gratitude_note ?? null, journal_text ?? null, id, userId],
  );
  return result.rows[0];
}

export async function removeEntry(id, userId) {
  const result = await pool.query(
    `DELETE FROM journal_entries WHERE id = $1 AND user_id = $2 RETURNING ${COLUMNS}`,
    [id, userId],
  );
  return result.rows[0];
}
