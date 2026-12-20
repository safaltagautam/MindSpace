import Icon from "./Icon.jsx";
import { formatWeekRange } from "../../utils/dates.js";

export default function WeekNav({ start, end, onPrevious, onNext, onToday }) {
    return (
        <div className="flex flex-wrap items-center gap-2">
            <button
                type="button"
                onClick={onPrevious}
                aria-label="Previous week"
                className="rounded-full bg-field p-2 text-ink hover:bg-brand-100"
            >
                <Icon name="arrowLeft" className="h-4 w-4" />
            </button>
            <span className="min-w-40 text-center text-sm font-semibold">{formatWeekRange(start, end)}</span>
            <button
                type="button"
                onClick={onNext}
                aria-label="Next week"
                className="rounded-full bg-field p-2 text-ink hover:bg-brand-100"
            >
                <Icon name="arrowRight" className="h-4 w-4" />
            </button>
            {onToday && (
                <button
                    type="button"
                    onClick={onToday}
                    className="rounded-full px-3 py-1.5 text-xs font-semibold text-brand-700 hover:bg-brand-50"
                >
                    This week
                </button>
            )}
        </div>
    );
}
