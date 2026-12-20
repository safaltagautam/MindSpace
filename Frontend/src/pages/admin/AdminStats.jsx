import { useCallback, useState } from "react";
import PageHeader from "../../components/app/PageHeader.jsx";
import BarChart from "../../components/stats/BarChart.jsx";
import Card from "../../components/ui/Card.jsx";
import LoadingState from "../../components/ui/LoadingState.jsx";
import WeekNav from "../../components/ui/WeekNav.jsx";
import { useApi } from "../../hooks/useApi.js";
import { getAdminWeeklyStats } from "../../services/adminService.js";
import { addDays, mondayOf, todayString } from "../../utils/dates.js";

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

export default function AdminStats() {
    const today = todayString();
    const [start, setStart] = useState(mondayOf(today));
    const load = useCallback(() => getAdminWeeklyStats(start), [start]);
    const { data, loading, error } = useApi(load);

    return (
        <div>
            <PageHeader title="Weekly Stats" subtitle="All users combined">
                <WeekNav
                    start={start}
                    end={addDays(start, 6)}
                    onPrevious={() => setStart(addDays(start, -7))}
                    onNext={() => setStart(addDays(start, 7))}
                    onToday={() => setStart(mondayOf(today))}
                />
            </PageHeader>

            <LoadingState loading={loading} error={error}>
                {data && (
                    <div className="space-y-6">
                        <div className="grid gap-4 sm:grid-cols-3">
                            <StatCard label="Average mood" value={data.average_mood} unit="/ 5" />
                            <StatCard label="Average water" value={data.average_water} unit="glasses" />
                            <StatCard label="Entries written" value={data.entries_written} />
                        </div>
                        <Card>
                            <h2 className="mb-4 text-base font-bold">Journal entries per day</h2>
                            <BarChart days={data.days} valueKey="entries" max={5} unitLabel="Journal entries" />
                        </Card>
                        <div className="rounded-2xl bg-brand-50 p-4 text-sm text-ink-soft">
                            Stats are anonymous and combined. Admins cannot read private journal entries.
                        </div>
                    </div>
                )}
            </LoadingState>
        </div>
    );
}
