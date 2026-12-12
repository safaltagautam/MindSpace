import { useState } from "react";

const moods = [
    { value: 1, label: "Very low", color: "bg-mood-1" },
    { value: 2, label: "Low", color: "bg-mood-2" },
    { value: 3, label: "Okay", color: "bg-mood-3" },
    { value: 4, label: "Good", color: "bg-mood-4" },
    { value: 5, label: "Great", color: "bg-mood-5" },
];

export default function MoodPicker() {
    const [selected, setSelected] = useState(null);

    return (
        <div>
            <p id="mood-label" className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
                How are you feeling today?
            </p>
            <div className="mt-3 flex items-center gap-3" role="group" aria-labelledby="mood-label">
                {moods.map((mood) => (
                    <button
                        key={mood.value}
                        type="button"
                        title={mood.label}
                        aria-label={mood.label}
                        aria-pressed={selected === mood.value}
                        onClick={() => setSelected(mood.value)}
                        className={`h-10 w-10 rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 focus-visible:ring-offset-cream ${mood.color} ${selected === mood.value ? "scale-110 ring-2 ring-brand-700 ring-offset-2 ring-offset-cream" : "hover:scale-105"}`}
                    />
                ))}
            </div>
        </div>
    );
}
