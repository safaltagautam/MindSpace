import { useCallback, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../../components/app/PageHeader.jsx";
import Card from "../../components/ui/Card.jsx";
import Icon from "../../components/ui/Icon.jsx";
import LoadingState from "../../components/ui/LoadingState.jsx";
import { useApi } from "../../hooks/useApi.js";
import { listEntries } from "../../services/journalService.js";
import { MOOD_COLORS, MOODS, WEEKDAYS } from "../../utils/constants.js";
import { monthRange, toDateString, todayString } from "../../utils/dates.js";

export default function CalendarPage() {
    const today = todayString();
    const [cursor, setCursor] = useState(() => {
        const now = new Date();
        return { year: now.getFullYear(), month: now.getMonth() };
    });

    const firstDay = new Date(cursor.year, cursor.month, 1);
    const daysInMonth = new Date(cursor.year, cursor.month + 1, 0).getDate();
    const range = useMemo(() => monthRange(cursor.year, cursor.month), [cursor]);

    const load = useCallback(() => listEntries(range), [range]);
    const { data, loading, error } = useApi(load);

    const moodByDate = new Map((data ?? []).map((entry) => [entry.entry_date, entry.mood]));
    const leadingBlanks = (firstDay.getDay() + 6) % 7;
    const cells = [
        ...Array.from({ length: leadingBlanks }, () => null),
        ...Array.from({ length: daysInMonth }, (_, index) => toDateString(new Date(cursor.year, cursor.month, index + 1))),
    ];

    function shiftMonth(step) {
        const next = new Date(cursor.year, cursor.month + step, 1);
        setCursor({ year: next.getFullYear(), month: next.getMonth() });
    }

    return (
        <div>
            <PageHeader title="Mood Calendar" subtitle="Tap a day to open that journal entry." />
            <Card>
                <div className="mb-4 flex items-center justify-between">
                    <button type="button" onClick={() => shiftMonth(-1)} aria-label="Previous month" className="rounded-full bg-field p-2 hover:bg-brand-100">
                        <Icon name="arrowLeft" className="h-4 w-4" />
                    </button>
                    <h2 className="text-base font-bold">
                        {firstDay.toLocaleDateString(undefined, { month: "long", year: "numeric" })}
                    </h2>
                    <button type="button" onClick={() => shiftMonth(1)} aria-label="Next month" className="rounded-full bg-field p-2 hover:bg-brand-100">
                        <Icon name="arrowRight" className="h-4 w-4" />
                    </button>
                </div>

                <LoadingState loading={loading} error={error}>
                    <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
                        {WEEKDAYS.map((day) => (
                            <div key={day} className="pb-1 text-center text-xs font-medium text-ink-soft">{day}</div>
                        ))}
                        {cells.map((date, index) => {
                            if (!date) return <div key={`blank-${index}`} />;
                            const mood = moodByDate.get(date);
                            const dayNumber = Number(date.slice(8));
                            const future = date > today;
                            return (
                                <Link
                                    key={date}
                                    to={`/journal?date=${date}`}
                                    aria-label={`${date}${mood ? `, mood ${MOODS[mood - 1].label}` : ", no entry"}`}
                                    className={`flex aspect-square items-center justify-center rounded-xl text-sm font-semibold transition hover:ring-2 hover:ring-brand-500 ${mood ? `${MOOD_COLORS[mood]} text-white` : "bg-field text-ink-soft"} ${future ? "opacity-40" : ""} ${date === today ? "ring-2 ring-brand-700" : ""}`}
                                >
                                    {dayNumber}
                                </Link>
                            );
                        })}
                    </div>
                </LoadingState>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-soft">
                    {MOODS.map((mood) => (
                        <span key={mood.value} className="flex items-center gap-1.5">
                            <span className={`h-3 w-3 rounded-full ${MOOD_COLORS[mood.value]}`} />
                            {mood.label}
                        </span>
                    ))}
                    <span className="flex items-center gap-1.5">
                        <span className="h-3 w-3 rounded-full bg-field" />
                        No entry
                    </span>
                </div>
            </Card>
        </div>
    );
}
