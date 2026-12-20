import { useCallback, useState } from "react";
import PageHeader from "../../components/app/PageHeader.jsx";
import HabitRow from "../../components/habits/HabitRow.jsx";
import Alert from "../../components/ui/Alert.jsx";
import Button from "../../components/ui/Button.jsx";
import Card from "../../components/ui/Card.jsx";
import ConfirmDialog from "../../components/ui/ConfirmDialog.jsx";
import Input from "../../components/ui/Input.jsx";
import LoadingState from "../../components/ui/LoadingState.jsx";
import WeekNav from "../../components/ui/WeekNav.jsx";
import { useApi } from "../../hooks/useApi.js";
import { createHabit, deleteHabit, getHabitWeek, renameHabit, setHabitLog } from "../../services/habitService.js";
import { WEEKDAYS } from "../../utils/constants.js";
import { addDays, mondayOf, todayString } from "../../utils/dates.js";
import { validateHabitName } from "../../utils/validators.js";

export default function HabitsPage() {
    const today = todayString();
    const [start, setStart] = useState(mondayOf(today));
    const load = useCallback(() => getHabitWeek(start), [start]);
    const { data, loading, error, reload } = useApi(load);
    const [name, setName] = useState("");
    const [fieldError, setFieldError] = useState("");
    const [actionError, setActionError] = useState("");
    const [toDelete, setToDelete] = useState(null);
    const [busy, setBusy] = useState(false);

    const weekDates = Array.from({ length: 7 }, (_, index) => addDays(start, index));

    async function run(action) {
        setActionError("");
        try {
            await action();
            reload();
        } catch (failure) {
            setActionError(failure.message);
        }
    }

    async function handleAdd(event) {
        event.preventDefault();
        const message = validateHabitName(name);
        setFieldError(message);
        if (message) return;
        await run(() => createHabit(name.trim()));
        setName("");
    }

    async function handleDelete() {
        setBusy(true);
        await run(() => deleteHabit(toDelete.id));
        setBusy(false);
        setToDelete(null);
    }

    return (
        <div>
            <PageHeader title="Habit Tracker" subtitle="Tap a circle to mark a habit as done for that day.">
                <WeekNav
                    start={start}
                    end={addDays(start, 6)}
                    onPrevious={() => setStart(addDays(start, -7))}
                    onNext={() => setStart(addDays(start, 7))}
                    onToday={() => setStart(mondayOf(today))}
                />
            </PageHeader>

            <div className="space-y-6">
                <Card>
                    <LoadingState loading={loading} error={error}>
                        {data && (
                            <>
                                <div className="mb-5">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-semibold">Weekly completion</span>
                                        <span className="font-bold text-brand-700">{data.completion_percent}%</span>
                                    </div>
                                    <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-field">
                                        <div className="h-full rounded-full bg-brand-500" style={{ width: `${data.completion_percent}%` }} />
                                    </div>
                                </div>

                                {data.habits.length === 0 ? (
                                    <p className="py-4 text-sm text-ink-soft">You have no habits yet. Add your first one below.</p>
                                ) : (
                                    <div className="overflow-x-auto">
                                        <table className="w-full min-w-[34rem]">
                                            <thead>
                                                <tr className="text-left text-xs text-ink-soft">
                                                    <th className="pb-2 font-medium">Habit</th>
                                                    {WEEKDAYS.map((day) => (
                                                        <th key={day} className="px-1 pb-2 text-center font-medium">{day}</th>
                                                    ))}
                                                    <th />
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {data.habits.map((habit) => (
                                                    <HabitRow
                                                        key={habit.id}
                                                        habit={habit}
                                                        weekDates={weekDates}
                                                        today={today}
                                                        onToggle={(id, date, done) => run(() => setHabitLog(id, date, done))}
                                                        onRename={(id, value) => run(() => renameHabit(id, value))}
                                                        onDelete={setToDelete}
                                                    />
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </>
                        )}
                    </LoadingState>
                    <div className="mt-3"><Alert>{actionError}</Alert></div>
                </Card>

                <Card>
                    <h2 className="text-base font-bold">Add a habit</h2>
                    <form onSubmit={handleAdd} noValidate className="mt-3 flex flex-wrap items-start gap-3">
                        <div className="min-w-56 flex-1">
                            <Input
                                id="habit-name"
                                aria-label="Habit name"
                                placeholder="For example: Read 10 pages"
                                value={name}
                                onChange={(event) => {
                                    setName(event.target.value);
                                    setFieldError("");
                                }}
                                error={fieldError}
                            />
                        </div>
                        <Button type="submit">Add habit</Button>
                    </form>
                </Card>
            </div>

            {toDelete && (
                <ConfirmDialog
                    title="Delete this habit?"
                    message={`"${toDelete.habit_name}" and its history will be removed. This cannot be undone.`}
                    confirmLabel="Delete habit"
                    busy={busy}
                    onConfirm={handleDelete}
                    onCancel={() => setToDelete(null)}
                />
            )}
        </div>
    );
}
