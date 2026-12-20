import pool from "../config/db.js";

export async function createWaterTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS water_logs (
id SERIAL PRIMARY KEY,
user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
log_date DATE NOT NULL DEFAULT CURRENT_DATE,
glasses INTEGER NOT NULL DEFAULT 1 CHECK (glasses BETWEEN 1 AND 30),
created_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
}

const COLUMNS = "id, user_id, log_date, glasses, created_at";

export async function findWaterLogs(userId, logDate) {
  const result = await pool.query(
    `SELECT ${COLUMNS} FROM water_logs
WHERE user_id = $1 AND log_date = $2
ORDER BY created_at, id`,
    [userId, logDate],
  );
  return result.rows;
}

export async function findWaterLogById(id, userId) {
  const result = await pool.query(
    `SELECT ${COLUMNS} FROM water_logs WHERE id = $1 AND user_id = $2`,
    [id, userId],
  );
  return result.rows[0];
}

export async function insertWaterLog(userId, logDate, glasses) {
  const result = await pool.query(
    `INSERT INTO water_logs (user_id, log_date, glasses)
VALUES ($1, $2, $3)
RETURNING ${COLUMNS}`,
    [userId, logDate, glasses],
  );
  return result.rows[0];
}

export async function updateWaterLog(id, userId, glasses) {
  const result = await pool.query(
    `UPDATE water_logs SET glasses = $1 WHERE id = $2 AND user_id = $3
RETURNING ${COLUMNS}`,
    [glasses, id, userId],
  );
  return result.rows[0];
}

export async function removeWaterLog(id, userId) {
  const result = await pool.query(
    `DELETE FROM water_logs WHERE id = $1 AND user_id = $2
RETURNING ${COLUMNS}`,
    [id, userId],
  );
  return result.rows[0];
}
