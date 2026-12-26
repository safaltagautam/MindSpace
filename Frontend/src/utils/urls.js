import { API_BASE_URL } from "../api/client.js";

// Profile pictures are public files served by the backend under /uploads/avatars.
// VITE_UPLOADS_URL can override the address (for example when deployed).
const UPLOADS_URL = (import.meta.env.VITE_UPLOADS_URL || `${API_BASE_URL}/uploads`)
    .replace(/\/$/, "");

// avatar_path looks like "avatars/<uuid>.jpg", so we only add the base address.
export function uploadUrl(path) {
    return `${UPLOADS_URL}/${path}`;
}

// Journal pictures are private: they are loaded through an API route that checks
// the owner. `version` changes after an upload so the browser does not show a cached old picture.
export function journalImageUrl(id, version = 0) {
    return `${API_BASE_URL}/api/journal/${id}/image?v=${version}`;
}
