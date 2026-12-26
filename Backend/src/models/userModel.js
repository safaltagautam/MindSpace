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
  //  profile picture. ALTER ... IF NOT EXISTS upgrades a database that
  // was created in Sprint 4 without losing any users. We store only a relative
  // path such as "avatars/<uuid>.jpg", never the image itself.
  await pool.query(
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_path TEXT",
  );
}

const PUBLIC_COLUMNS =
  "id, name, email, role, status, theme_mode, ambience, daily_water_target, avatar_path, created_at";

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
// avatarPath is optional so the seeded admin can still be created without a picture.
export async function createUser(
  name,
  email,
  passwordHash,
  role = "user",
  avatarPath = null,
) {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, role, avatar_path)
VALUES ($1, $2, $3, $4, $5)
RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash, role, avatarPath],
  );
  return result.rows[0];
}

// Saves (or clears, when avatarPath is null) the profile picture of one user.
export async function setAvatar(id, avatarPath) {
  const result = await pool.query(
    `UPDATE users SET avatar_path = $1 WHERE id = $2 RETURNING ${PUBLIC_COLUMNS}`,
    [avatarPath, id],
  );
  return result.rows[0];
}

// Gets all files uploaded by a user, including profile and journal images.
// Called before deleting an account to remove these files from storage too.
export async function findUploadPaths(userId) {
  const result = await pool.query(
    `SELECT avatar_path AS path FROM users WHERE id = $1
UNION ALL
SELECT image_path FROM journal_entries WHERE user_id = $1`,
    [userId],
  );
  return result.rows.map((row) => row.path).filter(Boolean);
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
