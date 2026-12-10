import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createHabitTables } from "../models/habitModel.js";
import { createJournalTable } from "../models/journalModel.js";
import { createGoalsTable } from "../models/goalModel.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  
  await createUsersTable();
  await createHabitTables();
  await createJournalTable();
  await createGoalsTable();

}
