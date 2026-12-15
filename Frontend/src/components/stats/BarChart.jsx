import { MOOD_COLORS, WEEKDAYS } from "../../utils/constants.js";
import { parseDate } from "../../utils/dates.js";

export default function BarChart({ days, valueKey, max, barClass = "bg-water", showMood = false, unitLabel }) {
    const top = Math.max(max, ...days.map((day) => day[valueKey]), 1);

    return (
        <div className="flex h-56 items-end gap-2 sm:gap-4" role="img" aria-label={`${unitLabel} for each day of the week`}>
            {days.map((day) => {
                const weekday = WEEKDAYS[(parseDate(day.date).getDay() + 6) % 7];
                const height = Math.round((day[valueKey] / top) * 100);
                return (
                    <div key={day.date} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                        <span className="text-xs font-semibold text-ink">{day[valueKey]}</span>
                        <div className="flex w-full flex-1 items-end">
                            <div
                                className={`w-full rounded-t-lg ${barClass}`}
                                style={{ height: `${height}%`, minHeight: day[valueKey] > 0 ? "6px" : "2px", opacity: day[valueKey] > 0 ? 1 : 0.35 }}
                            />
                        </div>
                        {showMood && (
                            <span
                                className={`h-3 w-3 rounded-full ${day.mood ? MOOD_COLORS[day.mood] : "bg-field"}`}
                                title={day.mood ? `Mood ${day.mood}` : "No entry"}
                            />
                        )}
                        <span className="text-xs text-ink-soft">{weekday}</span>
                    </div>
                );
            })}
        </div>
    );
}
