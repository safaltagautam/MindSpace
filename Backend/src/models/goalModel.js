import pool from "../config/db.js";


export async function createGoalsTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS goals (
id SERIAL PRIMARY KEY,
user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
title VARCHAR(150) NOT NULL,
priority VARCHAR(10) NOT NULL DEFAULT 'medium'
CHECK (priority IN ('low', 'medium', 'high')),
goal_date DATE NOT NULL DEFAULT CURRENT_DATE,
status VARCHAR(10) NOT NULL DEFAULT 'pending'
CHECK (status IN ('pending', 'done'))
)
`);
}

const COLUMNS = "id, user_id, title, priority, goal_date, status";

export async function findGoals(userId, { date, status }) {
  const conditions = ["user_id = $1"];
  const values = [userId];
  if (date) {
    values.push(date);
    conditions.push(`goal_date = $${values.length}`);
  }
  if (status) {
    values.push(status);
    conditions.push(`status = $${values.length}`);
  }
  const result = await pool.query(
    `SELECT ${COLUMNS} FROM goals
WHERE ${conditions.join(" AND ")}
ORDER BY goal_date DESC,
CASE priority WHEN 'high' THEN 1 WHEN 'medium' THEN 2 ELSE 3 END,
id`,
    values,
  );
  return result.rows;
}

export async function findGoalById(id, userId) {
  const result = await pool.query(
    `SELECT ${COLUMNS} FROM goals WHERE id = $1 AND user_id = $2`,
    [id, userId],
  );
  return result.rows[0];
}

export async function insertGoal(userId, title, priority, goalDate, status) {
  const result = await pool.query(
    `INSERT INTO goals (user_id, title, priority, goal_date, status)
VALUES ($1, $2, COALESCE($3, 'medium'), COALESCE($4, CURRENT_DATE), COALESCE($5, 'pending'))
RETURNING ${COLUMNS}`,
    [userId, title, priority ?? null, goalDate ?? null, status ?? null],
  );
  return result.rows[0];
}

export async function updateGoal(id, userId, { title, priority, goal_date, status }) {
  const result = await pool.query(
    `UPDATE goals SET
title = COALESCE($1, title),
priority = COALESCE($2, priority),
goal_date = COALESCE($3, goal_date),
status = COALESCE($4, status)
WHERE id = $5 AND user_id = $6
RETURNING ${COLUMNS}`,
    [title ?? null, priority ?? null, goal_date ?? null, status ?? null, id, userId],
  );
  return result.rows[0];
}

export async function removeGoal(id, userId) {
  const result = await pool.query(
    `DELETE FROM goals WHERE id = $1 AND user_id = $2 RETURNING ${COLUMNS}`,
    [id, userId],
  );
  return result.rows[0];
}
