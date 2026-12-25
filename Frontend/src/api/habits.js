import { request } from "./client.js";

export function getHabitWeek(start) {
    return request("/api/habits/week", { params: { start } });
}

export function createHabit(habitName) {
    return request("/api/habits", { method: "POST", body: { habit_name: habitName } });
}

export function renameHabit(id, habitName) {
    return request(`/api/habits/${id}`, { method: "PUT", body: { habit_name: habitName } });
}

export function deleteHabit(id) {
    return request(`/api/habits/${id}`, { method: "DELETE" });
}

export function setHabitLog(id, logDate, isDone) {
    return request(`/api/habits/${id}/log`, {
        method: "PUT",
        body: { log_date: logDate, is_done: isDone },
    });
}
