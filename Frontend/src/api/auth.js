import { request } from "./client.js";

export function registerUser(form) {
    return request("/api/auth/register", { method: "POST", body: form });
}

export function loginUser(credentials) {
    return request("/api/auth/login", { method: "POST", body: credentials });
}

export function getCurrentUser() {
    return request("/api/auth/me");
}

export function logoutUser() {
    return request("/api/auth/logout", { method: "POST" });
}

export function updateProfile(changes) {
    return request("/api/auth/me", { method: "PUT", body: changes });
}

export function deleteAccount(password) {
    return request("/api/auth/me", { method: "DELETE", body: { password } });
}

