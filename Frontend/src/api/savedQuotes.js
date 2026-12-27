import { request } from "./client.js";

// User-side CRUD for bookmarked quotes.
export function listSavedQuotes() {
    return request("/api/saved-quotes");
}

export function saveQuote(quoteId, note = "") {
    return request("/api/saved-quotes", { method: "POST", body: { quote_id: quoteId, note } });
}

export function updateSavedQuote(id, note) {
    return request(`/api/saved-quotes/${id}`, { method: "PUT", body: { note } });
}

export function deleteSavedQuote(id) {
    return request(`/api/saved-quotes/${id}`, { method: "DELETE" });
}
