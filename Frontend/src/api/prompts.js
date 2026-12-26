import { request } from "./client.js";

// User side: the prompt shown on the journal page today.
export function getPromptOfTheDay() {
    return request("/api/prompts/today");
}

// Admin side: full CRUD of the prompt library.
export function listPrompts(search) {
    return request("/api/prompts", { params: { search } });
}

export function createPrompt(prompt) {
    return request("/api/prompts", { method: "POST", body: prompt });
}

export function updatePrompt(id, prompt) {
    return request(`/api/prompts/${id}`, { method: "PUT", body: prompt });
}

export function deletePrompt(id) {
    return request(`/api/prompts/${id}`, { method: "DELETE" });
}
