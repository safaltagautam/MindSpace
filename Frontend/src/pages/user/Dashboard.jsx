import { Link } from "react-router-dom";
import AccountStrip from "../../components/app/AccountStrip.jsx";
import QuoteCard from "../../components/quotes/QuoteCard.jsx";
import Card from "../../components/ui/Card.jsx";
import Icon from "../../components/ui/Icon.jsx";
import LoadingState from "../../components/ui/LoadingState.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useApi } from "../../hooks/useApi.js";
import { getQuoteOfTheDay, getSummary } from "../../services/statsService.js";

function greeting() {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
}

function HubCard({ to, icon, title, detail }) {
    return (
        <Link to={to} className="group block h-full">
            <Card className="h-full transition group-hover:-translate-y-0.5 group-hover:ring-brand-500">
                <span className="inline-flex rounded-xl bg-brand-50 p-2.5 text-brand-700">
                    <Icon name={icon} />
                </span>
                <h2 className="mt-4 text-base font-bold text-ink">{title}</h2>
                <p className="mt-1 text-sm text-ink-soft">{detail}</p>
            </Card>
        </Link>
    );
}

export default function Dashboard() {
    const { user } = useAuth();
    const summary = useApi(getSummary);
    const quote = useApi(getQuoteOfTheDay);
    const stats = summary.data;

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                        {greeting()}, {user?.name}
                    </h1>
                    <p className="mt-1 text-sm text-ink-soft">What would you like to look after today?</p>
                </div>
                {stats && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
                        <Icon name="flame" className="h-4 w-4" />
                        {stats.streak}-day active streak
                    </span>
                )}
            </div>

            <AccountStrip />

            <LoadingState loading={summary.loading} error={summary.error}>
                {stats && (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <HubCard
                            to="/journal"
                            icon="journal"
                            title="Daily Journal"
                            detail={`${stats.total_entries} total ${stats.total_entries === 1 ? "entry" : "entries"}`}
                        />
                        <HubCard
                            to="/habits"
                            icon="habits"
                            title="Habit Tracker"
                            detail={`${stats.weekly_habit_percent}% weekly completion`}
                        />
                        <HubCard
                            to="/water"
                            icon="water"
                            title="Water Tracker"
                            detail={`Daily goal: ${stats.daily_water_target} glasses`}
                        />
                        <HubCard
                            to="/calendar"
                            icon="calendar"
                            title="Mood Calendar"
                            detail="See your month at a glance"
                        />
                        <HubCard
                            to="/stats"
                            icon="stats"
                            title="Weekly Stats"
                            detail="Mood, water and habits together"
                        />
                        <HubCard
                            to="/profile"
                            icon="profile"
                            title="Profile & Settings"
                            detail="Appearance, ambience and account"
                        />
                    </div>
                )}
            </LoadingState>

            <LoadingState loading={quote.loading} error={quote.error}>
                <QuoteCard quote={quote.data?.quote} />
            </LoadingState>
        </div>
    );
}
