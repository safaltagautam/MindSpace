import { MOODS, MOOD_COLORS } from "../../utils/constants.js";

export default function MoodSelector({ value, onChange, error }) {
    return (
        <fieldset>
            <legend className="text-xs font-semibold text-ink">How are you feeling today?</legend>
            <div className="mt-3 flex flex-wrap gap-3">
                {MOODS.map((mood) => {
                    const selected = value === mood.value;
                    return (
                        <button
                            key={mood.value}
                            type="button"
                            onClick={() => onChange(mood.value)}
                            aria-pressed={selected}
                            className="flex flex-col items-center gap-1.5"
                        >
                            <span
                                className={`h-12 w-12 rounded-full transition ${MOOD_COLORS[mood.value]} ${selected ? "ring-4 ring-brand-500 ring-offset-2 ring-offset-card" : "opacity-70 hover:opacity-100"}`}
                            />
                            <span className={`text-xs ${selected ? "font-bold text-ink" : "text-ink-soft"}`}>{mood.label}</span>
                        </button>
                    );
                })}
            </div>
            {error && <p className="mt-2 text-xs text-danger" role="alert">{error}</p>}
        </fieldset>
    );
}
