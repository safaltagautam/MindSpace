import pool from "../config/db.js";


export async function createUsersTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS users (
id SERIAL PRIMARY KEY,
name VARCHAR(100) NOT NULL,
email VARCHAR(255) UNIQUE NOT NULL,
password_hash TEXT NOT NULL,
role VARCHAR(20) NOT NULL DEFAULT 'user'
CHECK (role IN ('user', 'admin')),
status VARCHAR(20) NOT NULL DEFAULT 'active'
CHECK (status IN ('active', 'reported')),
theme_mode VARCHAR(10) NOT NULL DEFAULT 'day'
CHECK (theme_mode IN ('day', 'night')),
ambience VARCHAR(20) NOT NULL DEFAULT 'soft-cream'
CHECK (ambience IN ('soft-cream', 'sage-calm', 'lavender-hush')),
daily_water_target INTEGER NOT NULL DEFAULT 8
CHECK (daily_water_target BETWEEN 1 AND 30),
created_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
}

const PUBLIC_COLUMNS =
  "id, name, email, role, status, theme_mode, ambience, daily_water_target, created_at";

export async function findByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  return result.rows[0];
}
export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id],
  );
  return result.rows[0];
}
export async function createUser(name, email, passwordHash, role = "user") {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
VALUES ($1, $2, $3, $4)
RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash, role],
  );
  return result.rows[0];
}


export async function updateUser(id, { name, theme_mode, ambience, daily_water_target }) {
  const result = await pool.query(
    `UPDATE users SET
name = COALESCE($1, name),
theme_mode = COALESCE($2, theme_mode),
ambience = COALESCE($3, ambience),
daily_water_target = COALESCE($4, daily_water_target)
WHERE id = $5
RETURNING ${PUBLIC_COLUMNS}`,
    [name ?? null, theme_mode ?? null, ambience ?? null, daily_water_target ?? null, id],
  );
  return result.rows[0];
}


export async function deleteUser(id) {
  await pool.query("DELETE FROM users WHERE id = $1", [id]);
}

export async function upsertAdmin(name, email, passwordHash) {
  await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
VALUES ($1, $2, $3, 'admin')
ON CONFLICT (email) DO UPDATE SET role = 'admin'`,
    [name, email, passwordHash],
  );
}
