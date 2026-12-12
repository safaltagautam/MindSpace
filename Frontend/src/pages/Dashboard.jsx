import Container from "../components/layout/Container.jsx";
import Card from "../components/ui/Card.jsx";
import { useAuth } from "../context/AuthContext.jsx";

function formatCreatedAt(value) {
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

const themeNames = { day: "Day mode", night: "Night mode" };
const ambienceNames = {
    "soft-cream": "Soft cream",
    "sage-calm": "Sage calm",
    "lavender-hush": "Lavender hush",
};

function Field({ label, children, className = "" }) {
    return (
        <Card>
            <p className="text-xs font-medium text-ink-soft">{label}</p>
            <p className={`mt-2 break-words font-semibold text-ink ${className}`}>{children}</p>
        </Card>
    );
}

export default function Dashboard() {
    const { user } = useAuth();

    return (
        <section className="py-8 sm:py-12">
            <Container>
                <div className="mb-8">
                    <p className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                        Dashboard
                    </p>
                    <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                        Welcome, {user?.name || "friend"}
                    </h1>
                    <p className="mt-2 text-sm text-ink-soft">Your account information is shown below.</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <Field label="Name" className="text-xl">{user?.name || "—"}</Field>
                    <Field label="Role" className="text-xl capitalize">{user?.role || "—"}</Field>
                    <Field label="Account created" className="text-base">{formatCreatedAt(user?.created_at)}</Field>
                    <Field label="Email address" className="text-base">{user?.email || "—"}</Field>
                    <Field label="User ID" className="text-base">{user?.id ?? "—"}</Field>
                    <Field label="Daily water target" className="text-base">
                        {user?.daily_water_target ? `${user.daily_water_target} glasses` : "—"}
                    </Field>
                    <Field label="Appearance" className="text-base">
                        {themeNames[user?.theme_mode] || "—"}
                    </Field>
                    <Field label="Ambience" className="text-base">
                        {ambienceNames[user?.ambience] || "—"}
                    </Field>
                </div>

                <p className="mt-8 text-xs text-ink-soft">
                    These details are loaded from your protected MindSpace account. Journal, habits, goals and water
                    pages arrive in the next sprints.
                </p>
            </Container>
        </section>
    );
}
