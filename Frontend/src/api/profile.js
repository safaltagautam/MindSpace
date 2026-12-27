import { request } from "./client.js";

// Uploads or removes the logged-in user's picture.
// formData must contain the file named "avatar".
export function uploadAvatar(formData) {
    return request("/api/profile/avatar", { method: "PUT", body: formData });
}

// Only admins may remove their picture (it is mandatory for users).
export function removeAvatar() {
    return request("/api/profile/avatar", { method: "DELETE" });
}
