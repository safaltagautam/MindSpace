import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createHabitTables } from "../models/habitModel.js";
import { createJournalTable } from "../models/journalModel.js";
import { createGoalsTable } from "../models/goalModel.js";
import { seedAdmin } from "./seedAdmin.js";
import { createWaterTable } from "../models/waterModel.js";
import { createQuotesTable, seedQuotes } from "../models/quoteModel.js";
import { createSavedQuotesTable } from "../models/savedQuoteModel.js";
import { createPromptsTable, seedPrompts } from "../models/promptModel.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  
  await createUsersTable();
  await createHabitTables();
  await createJournalTable();
  await createGoalsTable();
  await createWaterTable();
  await createQuotesTable();
  await seedQuotes();
  await createSavedQuotesTable();
  await createPromptsTable();
  await seedPrompts();
  await seedAdmin();

}
