const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:8000")
    .replace(/\/$/, "");


async function request(path, options = {}) {
    const { method = "GET", body } = options;
    const response = await fetch(`${API_BASE_URL}${path}`, {
        method,
        credentials: "include",
        headers: body === undefined ? undefined : { "Content-Type": "application/json" },
        body: body === undefined ? undefined : JSON.stringify(body),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        const message = typeof data.message === "string"
            ? data.message
            : "The request could not be completed.";
        throw new Error(message);
    }

    return data;
}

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
