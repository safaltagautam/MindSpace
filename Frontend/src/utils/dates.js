export function toDateString(date) {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
}

export function todayString() {
    return toDateString(new Date());
}

export function parseDate(dateString) {
    const [year, month, day] = dateString.slice(0, 10).split("-").map(Number);
    return new Date(year, month - 1, day);
}

export function addDays(dateString, days) {
    const date = parseDate(dateString);
    date.setDate(date.getDate() + days);
    return toDateString(date);
}

export function mondayOf(dateString) {
    const date = parseDate(dateString);
    const sinceMonday = (date.getDay() + 6) % 7;
    return addDays(dateString, -sinceMonday);
}

export function formatDate(dateString, options = { day: "numeric", month: "short", year: "numeric" }) {
    return parseDate(dateString).toLocaleDateString(undefined, options);
}

export function formatWeekRange(start, end) {
    return `${formatDate(start, { day: "numeric", month: "short" })} – ${formatDate(end, { day: "numeric", month: "short", year: "numeric" })}`;
}

export function formatTime(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

export function formatDateTime(value) {
    if (!value) return "Not provided";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Not available";
    return date.toLocaleString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
}

export function monthRange(year, month) {
    const last = new Date(year, month + 1, 0).getDate();
    return {
        from: toDateString(new Date(year, month, 1)),
        to: toDateString(new Date(year, month, last)),
    };
}
