import pool from "../config/db.js";
try {
  
  await pool.query("DROP TABLE IF EXISTS habit_logs");
  await pool.query("DROP TABLE IF EXISTS habits");
  await pool.query("DROP TABLE IF EXISTS journal_entries");
  await pool.query("DROP TABLE IF EXISTS goals");
  await pool.query("DROP TABLE IF EXISTS users");
  console.log("All tables dropped. Restart the server to create them again.");
} finally {
  await pool.end();
}
