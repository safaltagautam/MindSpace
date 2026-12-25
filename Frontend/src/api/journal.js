import { request } from "./client.js";

export function listEntries(params) {
    return request("/api/journal", { params });
}

export function createEntry(entry) {
    return request("/api/journal", { method: "POST", body: entry });
}

export function updateEntry(id, entry) {
    return request(`/api/journal/${id}`, { method: "PUT", body: entry });
}

export function deleteEntry(id) {
    return request(`/api/journal/${id}`, { method: "DELETE" });
}
