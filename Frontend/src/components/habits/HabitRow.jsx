import { useState } from "react";
import Button from "../ui/Button.jsx";
import Icon from "../ui/Icon.jsx";
import { validateHabitName } from "../../utils/validators.js";

export default function HabitRow({ habit, weekDates, today, onToggle, onRename, onDelete }) {
    const [editing, setEditing] = useState(false);
    const [name, setName] = useState(habit.habit_name);
    const [error, setError] = useState("");

    const doneDates = new Set(habit.logs.filter((log) => log.is_done).map((log) => log.log_date));

    async function handleSave(event) {
        event.preventDefault();
        const message = validateHabitName(name);
        setError(message);
        if (message) return;
        await onRename(habit.id, name.trim());
        setEditing(false);
    }

    return (
        <tr className="border-t border-line">
            <td className="py-3 pr-3">
                {editing ? (
                    <form onSubmit={handleSave} noValidate className="flex flex-wrap items-center gap-2">
                        <input
                            aria-label="Habit name"
                            value={name}
                            onChange={(event) => {
                                setName(event.target.value);
                                setError("");
                            }}
                            className="min-h-9 w-40 rounded-full bg-field px-3 text-sm text-ink outline-none focus:ring-2 focus:ring-brand-100"
                        />
                        <Button type="submit" variant="soft" className="min-h-9 px-3">Save</Button>
                        <Button variant="ghost" className="min-h-9 px-3" onClick={() => {
                            setEditing(false);
                            setName(habit.habit_name);
                            setError("");
                        }}>Cancel</Button>
                        {error && <span className="w-full text-xs text-danger">{error}</span>}
                    </form>
                ) : (
                    <span className="text-sm font-semibold">{habit.habit_name}</span>
                )}
            </td>
            {weekDates.map((date) => {
                const done = doneDates.has(date);
                return (
                    <td key={date} className="px-1 py-3 text-center">
                        <button
                            type="button"
                            disabled={date > today}
                            onClick={() => onToggle(habit.id, date, !done)}
                            aria-label={`${habit.habit_name} on ${date}: ${done ? "done" : "not done"}`}
                            aria-pressed={done}
                            className={`h-7 w-7 rounded-full transition disabled:cursor-not-allowed disabled:opacity-30 ${done ? "bg-brand-500" : "bg-field hover:bg-brand-100"}`}
                        />
                    </td>
                );
            })}
            <td className="py-3 pl-3">
                <div className="flex justify-end gap-2 text-ink-soft">
                    <button type="button" onClick={() => setEditing(true)} aria-label={`Edit ${habit.habit_name}`} className="hover:text-brand-700">
                        <Icon name="edit" className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => onDelete(habit)} aria-label={`Delete ${habit.habit_name}`} className="hover:text-danger">
                        <Icon name="trash" className="h-4 w-4" />
                    </button>
                </div>
            </td>
        </tr>
    );
}
