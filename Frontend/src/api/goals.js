import { request } from "./client.js";

export function listGoals(params) {
    return request("/api/goals", { params });
}

export function createGoal(goal) {
    return request("/api/goals", { method: "POST", body: goal });
}

export function updateGoal(id, goal) {
    return request(`/api/goals/${id}`, { method: "PUT", body: goal });
}

export function deleteGoal(id) {
    return request(`/api/goals/${id}`, { method: "DELETE" });
}
