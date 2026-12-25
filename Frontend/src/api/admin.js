import { request } from "./client.js";

export function getOverview() {
    return request("/api/admin/overview");
}

export function getAdminWeeklyStats(start) {
    return request("/api/admin/stats/weekly", { params: { start } });
}

export function listUsers(search) {
    return request("/api/admin/users", { params: { search } });
}

export function setUserStatus(id, status) {
    return request(`/api/admin/users/${id}/status`, { method: "PUT", body: { status } });
}

export function deleteUser(id) {
    return request(`/api/admin/users/${id}`, { method: "DELETE" });
}

export function listQuotes() {
    return request("/api/quotes");
}

export function createQuote(quote) {
    return request("/api/quotes", { method: "POST", body: quote });
}

export function updateQuote(id, quote) {
    return request(`/api/quotes/${id}`, { method: "PUT", body: quote });
}

export function deleteQuote(id) {
    return request(`/api/quotes/${id}`, { method: "DELETE" });
}
