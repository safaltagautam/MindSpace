
export const habits = [
  { id: 1, user_id: 1, habit_name: "Morning stretch" },
  { id: 2, user_id: 1, habit_name: "Read 20 minutes" },
  { id: 3, user_id: 1, habit_name: "Meditate" },
  { id: 4, user_id: 1, habit_name: "No phone late" },
];

let nxtID = 5;

export function generateId() {
  return nxtID++;
}
