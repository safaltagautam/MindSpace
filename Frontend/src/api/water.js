import { request } from "./client.js";

export function getWaterDay(date) {
    return request("/api/water", { params: { date } });
}

export function addWater(glasses = 1, logDate) {
    return request("/api/water", { method: "POST", body: { glasses, log_date: logDate } });
}

export function updateWater(id, glasses) {
    return request(`/api/water/${id}`, { method: "PUT", body: { glasses } });
}

export function deleteWater(id) {
    return request(`/api/water/${id}`, { method: "DELETE" });
}
