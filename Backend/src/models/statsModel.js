import pool from "../config/db.js";

export async function findEntryDates(userId) {
  const result = await pool.query(
    "SELECT entry_date::text AS entry_date FROM journal_entries WHERE user_id = $1 ORDER BY entry_date DESC",
    [userId],
  );
  return result.rows.map((row) => row.entry_date);
}

export async function findUserTotals(userId) {
  const result = await pool.query(
    `SELECT
(SELECT COUNT(*) FROM journal_entries WHERE user_id = $1)::int AS total_entries,
(SELECT COUNT(*) FROM habits WHERE user_id = $1)::int AS total_habits,
(SELECT ROUND(AVG(mood), 1) FROM journal_entries WHERE user_id = $1)::float AS average_mood`,
    [userId],
  );
  return result.rows[0];
}

export async function findDailyMoods(userId, startDate, endDate) {
  const result = await pool.query(
    `SELECT entry_date::text AS date, mood FROM journal_entries
WHERE user_id = $1 AND entry_date BETWEEN $2 AND $3`,
    [userId, startDate, endDate],
  );
  return result.rows;
}

export async function findDailyWater(userId, startDate, endDate) {
  const result = await pool.query(
    `SELECT log_date::text AS date, SUM(glasses)::int AS glasses FROM water_logs
WHERE user_id = $1 AND log_date BETWEEN $2 AND $3
GROUP BY log_date`,
    [userId, startDate, endDate],
  );
  return result.rows;
}
