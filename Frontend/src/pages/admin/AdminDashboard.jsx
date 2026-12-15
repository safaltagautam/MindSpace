import { Link } from "react-router-dom";
import AccountStrip from "../../components/app/AccountStrip.jsx";
import PageHeader from "../../components/app/PageHeader.jsx";
import Card from "../../components/ui/Card.jsx";
import LoadingState from "../../components/ui/LoadingState.jsx";
import Button from "../../components/ui/Button.jsx";
import { useApi } from "../../hooks/useApi.js";
import { getOverview } from "../../services/adminService.js";
import { formatDate } from "../../utils/dates.js";

function StatCard({ label, value, unit }) {
    return (
        <Card>
            <p className="text-xs font-medium text-ink-soft">{label}</p>
            <p className="mt-2 text-3xl font-bold">
                {value ?? "—"}
                {value !== null && unit && <span className="ml-1 text-sm font-medium text-ink-soft">{unit}</span>}
            </p>
        </Card>
    );
}

export default function AdminDashboard() {
    const { data, loading, error } = useApi(getOverview);

    return (
        <div className="space-y-6">
            <PageHeader title="Admin Dashboard" subtitle="Overview of MindSpace this week" />
            <AccountStrip />

            <LoadingState loading={loading} error={error}>
                {data && (
                    <>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            <StatCard label="Total users" value={data.total_users} />
                            <StatCard label="Active this week" value={data.active_this_week} />
                            <StatCard label="Entries this week" value={data.entries_this_week} />
                            <StatCard label="Average mood" value={data.average_mood} unit="/ 5" />
                        </div>

                        <div className="grid gap-6 lg:grid-cols-3">
                            <Card>
                                <h2 className="text-base font-bold">Quick actions</h2>
                                <div className="mt-4 flex flex-col gap-2">
                                    <Button as={Link} to="/admin/quotes">Send a motivational quote</Button>
                                    <Button as={Link} to="/admin/stats" variant="soft">View weekly stats</Button>
                                    <Button as={Link} to="/admin/accounts" variant="soft">Manage accounts</Button>
                                </div>
                            </Card>

                            <Card className="lg:col-span-2">
                                <h2 className="text-base font-bold">Recent sign-ups</h2>
                                <ul className="mt-3 divide-y divide-line">
                                    {data.recent_signups.length === 0 && (
                                        <li className="py-3 text-sm text-ink-soft">No users have signed up yet.</li>
                                    )}
                                    {data.recent_signups.map((person) => (
                                        <li key={person.id} className="flex items-center justify-between gap-3 py-3">
                                            <span className="text-sm font-semibold">{person.name}</span>
                                            <span className="hidden flex-1 truncate text-sm text-ink-soft sm:block">{person.email}</span>
                                            <span className="text-xs text-ink-soft">{formatDate(person.created_at)}</span>
                                        </li>
                                    ))}
                                </ul>
                            </Card>
                        </div>
                    </>
                )}
            </LoadingState>
        </div>
    );
}
