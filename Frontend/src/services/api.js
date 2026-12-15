const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:8000")
    .replace(/\/$/, "");

export async function request(path, options = {}) {
    const { method = "GET", body, params } = options;

    let query = "";
    if (params) {
        const search = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== "") {
                search.set(key, value);
            }
        });
        const text = search.toString();
        query = text ? `?${text}` : "";
    }

    const response = await fetch(`${API_BASE_URL}${path}${query}`, {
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
        const error = new Error(message);
        error.status = response.status;
        throw error;
    }

    return data;
}
