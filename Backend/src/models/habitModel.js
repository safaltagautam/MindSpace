import pool from "../config/db.js";


export async function createHabitTables() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS habits (
id SERIAL PRIMARY KEY,
user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
habit_name VARCHAR(100) NOT NULL,
created_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
  await pool.query(`
CREATE TABLE IF NOT EXISTS habit_logs (
id SERIAL PRIMARY KEY,
habit_id INTEGER NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
log_date DATE NOT NULL,
is_done BOOLEAN NOT NULL DEFAULT TRUE,
UNIQUE (habit_id, log_date)
)
`);
}


export async function findHabits(userId, search) {
  if (search) {
    const result = await pool.query(
      `SELECT id, user_id, habit_name, created_at FROM habits
WHERE user_id = $1 AND habit_name ILIKE '%' || $2 || '%'
ORDER BY id`,
      [userId, search],
    );
    return result.rows;
  }
  const result = await pool.query(
    "SELECT id, user_id, habit_name, created_at FROM habits WHERE user_id = $1 ORDER BY id",
    [userId],
  );
  return result.rows;
}

export async function findHabitById(id, userId) {
  const result = await pool.query(
    "SELECT id, user_id, habit_name, created_at FROM habits WHERE id = $1 AND user_id = $2",
    [id, userId],
  );
  return result.rows[0];
}

export async function insertHabit(userId, habitName) {
  const result = await pool.query(
    `INSERT INTO habits (user_id, habit_name) VALUES ($1, $2)
RETURNING id, user_id, habit_name, created_at`,
    [userId, habitName],
  );
  return result.rows[0];
}

export async function updateHabitName(id, userId, habitName) {
  const result = await pool.query(
    `UPDATE habits SET habit_name = $1 WHERE id = $2 AND user_id = $3
RETURNING id, user_id, habit_name, created_at`,
    [habitName, id, userId],
  );
  return result.rows[0];
}

export async function removeHabit(id, userId) {
  const result = await pool.query(
    `DELETE FROM habits WHERE id = $1 AND user_id = $2
RETURNING id, user_id, habit_name, created_at`,
    [id, userId],
  );
  return result.rows[0];
}


export async function upsertHabitLog(habitId, logDate, isDone) {
  const result = await pool.query(
    `INSERT INTO habit_logs (habit_id, log_date, is_done) VALUES ($1, $2, $3)
ON CONFLICT (habit_id, log_date) DO UPDATE SET is_done = EXCLUDED.is_done
RETURNING id, habit_id, log_date, is_done`,
    [habitId, logDate, isDone],
  );
  return result.rows[0];
}


export async function findHabitsWithLogs(userId, startDate, endDate) {
  const result = await pool.query(
    `SELECT h.id, h.habit_name,
COALESCE(
  json_agg(json_build_object('log_date', l.log_date::text, 'is_done', l.is_done)
           ORDER BY l.log_date) FILTER (WHERE l.id IS NOT NULL),
  '[]'
) AS logs
FROM habits h
LEFT JOIN habit_logs l
  ON l.habit_id = h.id AND l.log_date BETWEEN $2 AND $3
WHERE h.user_id = $1
GROUP BY h.id
ORDER BY h.id`,
    [userId, startDate, endDate],
  );
  return result.rows;
}
