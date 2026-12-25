import { request } from "./api.js";

export function getSummary() {
    return request("/api/stats/summary");
}

export function getWeeklyStats(start) {
    return request("/api/stats/weekly", { params: { start } });
}

export function getQuoteOfTheDay() {
    return request("/api/quotes/today");
}
