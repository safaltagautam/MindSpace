import pool from "../config/db.js";

export async function findOverview() {
  const result = await pool.query(
    `SELECT
(SELECT COUNT(*) FROM users WHERE role = 'user')::int AS total_users,
(SELECT COUNT(DISTINCT user_id) FROM journal_entries
  WHERE entry_date >= CURRENT_DATE - 6)::int AS active_this_week,
(SELECT COUNT(*) FROM journal_entries
  WHERE entry_date >= CURRENT_DATE - 6)::int AS entries_this_week,
(SELECT ROUND(AVG(mood), 1) FROM journal_entries
  WHERE entry_date >= CURRENT_DATE - 6)::float AS average_mood`,
  );
  return result.rows[0];
}

export async function findRecentSignups(limit) {
  const result = await pool.query(
    `SELECT id, name, email, avatar_path, created_at FROM users
WHERE role = 'user'
ORDER BY created_at DESC, id DESC
LIMIT $1`,
    [limit],
  );
  return result.rows;
}

export async function findWeeklyAggregates(startDate, endDate) {
  const result = await pool.query(
    `SELECT
(SELECT ROUND(AVG(mood), 1) FROM journal_entries
  WHERE entry_date BETWEEN $1 AND $2)::float AS average_mood,
(SELECT COUNT(*) FROM journal_entries
  WHERE entry_date BETWEEN $1 AND $2)::int AS entries_written,
(SELECT COALESCE(SUM(glasses), 0) FROM water_logs
  WHERE log_date BETWEEN $1 AND $2)::int AS total_glasses,
(SELECT COUNT(DISTINCT user_id) FROM water_logs
  WHERE log_date BETWEEN $1 AND $2)::int AS water_users`,
    [startDate, endDate],
  );
  return result.rows[0];
}

export async function findEntriesPerDay(startDate, endDate) {
  const result = await pool.query(
    `SELECT entry_date::text AS date, COUNT(*)::int AS entries FROM journal_entries
WHERE entry_date BETWEEN $1 AND $2
GROUP BY entry_date`,
    [startDate, endDate],
  );
  return result.rows;
}

export async function findUsers(search) {
  const result = await pool.query(
    `SELECT id, name, email, role, status, avatar_path, created_at FROM users
WHERE role = 'user'
AND ($1::text IS NULL OR name ILIKE '%' || $1 || '%' OR email ILIKE '%' || $1 || '%')
ORDER BY created_at DESC, id DESC`,
    [search ?? null],
  );
  return result.rows;
}

export async function findUserForAdmin(id) {
  const result = await pool.query(
    "SELECT id, name, email, role, status, created_at FROM users WHERE id = $1",
    [id],
  );
  return result.rows[0];
}

export async function updateUserStatus(id, status) {
  const result = await pool.query(
    `UPDATE users SET status = $1 WHERE id = $2
RETURNING id, name, email, role, status, created_at`,
    [status, id],
  );
  return result.rows[0];
}

export async function removeUser(id) {
  const result = await pool.query(
    "DELETE FROM users WHERE id = $1 RETURNING id, name, email, role, status, created_at",
    [id],
  );
  return result.rows[0];
}
