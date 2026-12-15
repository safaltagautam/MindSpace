import { useCallback, useState } from "react";
import PageHeader from "../../components/app/PageHeader.jsx";
import BarChart from "../../components/stats/BarChart.jsx";
import Card from "../../components/ui/Card.jsx";
import LoadingState from "../../components/ui/LoadingState.jsx";
import WeekNav from "../../components/ui/WeekNav.jsx";
import { useApi } from "../../hooks/useApi.js";
import { getWeeklyStats } from "../../services/statsService.js";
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

function insightText(insight) {
    if (insight.high_water_mood !== null && insight.other_mood !== null) {
        return `On days with 6+ glasses of water your mood averaged ${insight.high_water_mood}, compared with ${insight.other_mood} on other days.`;
    }
    return "Log your mood and water on a few more days to see how they connect.";
}

export default function StatsPage() {
    const today = todayString();
    const [start, setStart] = useState(mondayOf(today));
    const load = useCallback(() => getWeeklyStats(start), [start]);
    const { data, loading, error } = useApi(load);

    return (
        <div>
            <PageHeader title="Weekly Stats" subtitle="How your mood, water and habits line up this week.">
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
                            <StatCard label="Average water" value={data.average_water} unit="glasses a day" />
                            <StatCard label="Habits done" value={`${data.habits_done_percent}%`} />
                        </div>

                        <Card>
                            <h2 className="mb-4 text-base font-bold">Water by day</h2>
                            <BarChart days={data.days} valueKey="glasses" max={8} showMood unitLabel="Glasses of water" />
                            <p className="mt-3 text-xs text-ink-soft">The dot under each bar shows that day&apos;s mood.</p>
                        </Card>

                        <div className="rounded-2xl bg-brand-50 p-5">
                            <h2 className="text-base font-bold">Insight</h2>
                            <p className="mt-2 text-sm text-ink-soft">{insightText(data.insight)}</p>
                        </div>
                    </div>
                )}
            </LoadingState>
        </div>
    );
}
