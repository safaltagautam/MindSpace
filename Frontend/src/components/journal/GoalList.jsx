import { useCallback, useState } from "react";
import Alert from "../ui/Alert.jsx";
import Button from "../ui/Button.jsx";
import Icon from "../ui/Icon.jsx";
import Input from "../ui/Input.jsx";
import LoadingState from "../ui/LoadingState.jsx";
import { useApi } from "../../hooks/useApi.js";
import { createGoal, deleteGoal, listGoals, updateGoal } from "../../services/goalService.js";
import { PRIORITIES } from "../../utils/constants.js";
import { validateGoalTitle } from "../../utils/validators.js";

export default function GoalList({ date }) {
    const load = useCallback(() => listGoals({ date }), [date]);
    const { data: goals, loading, error, reload } = useApi(load);
    const [title, setTitle] = useState("");
    const [priority, setPriority] = useState("medium");
    const [fieldError, setFieldError] = useState("");
    const [actionError, setActionError] = useState("");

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
        const message = validateGoalTitle(title);
        setFieldError(message);
        if (message) return;
        await run(() => createGoal({ title: title.trim(), priority, goal_date: date }));
        setTitle("");
    }

    return (
        <div>
            <h2 className="text-base font-bold">Today&apos;s goals</h2>
            <LoadingState loading={loading} error={error}>
                <ul className="mt-3 space-y-2">
                    {goals?.length === 0 && <li className="text-sm text-ink-soft">No goals for this day yet.</li>}
                    {goals?.map((goal) => (
                        <li key={goal.id} className="flex items-center gap-2 rounded-xl bg-field px-3 py-2">
                            <input
                                type="checkbox"
                                checked={goal.status === "done"}
                                onChange={() => run(() => updateGoal(goal.id, { status: goal.status === "done" ? "pending" : "done" }))}
                                aria-label={`Mark ${goal.title} as done`}
                                className="h-4 w-4 accent-brand-500"
                            />
                            <span className={`flex-1 break-words text-sm ${goal.status === "done" ? "text-ink-soft line-through" : ""}`}>
                                {goal.title}
                            </span>
                            <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-semibold capitalize text-brand-700">
                                {goal.priority}
                            </span>
                            <button
                                type="button"
                                onClick={() => run(() => deleteGoal(goal.id))}
                                aria-label={`Delete goal ${goal.title}`}
                                className="text-ink-soft hover:text-danger"
                            >
                                <Icon name="trash" className="h-4 w-4" />
                            </button>
                        </li>
                    ))}
                </ul>
            </LoadingState>
            <form onSubmit={handleAdd} noValidate className="mt-3 space-y-2">
                <Input
                    id="goal-title"
                    placeholder="Add a goal"
                    value={title}
                    onChange={(event) => {
                        setTitle(event.target.value);
                        setFieldError("");
                    }}
                    error={fieldError}
                />
                <div className="flex gap-2">
                    <select
                        aria-label="Priority"
                        value={priority}
                        onChange={(event) => setPriority(event.target.value)}
                        className="min-h-11 flex-1 rounded-full bg-field px-4 text-sm capitalize text-ink outline-none"
                    >
                        {PRIORITIES.map((item) => (
                            <option key={item} value={item}>{item} priority</option>
                        ))}
                    </select>
                    <Button type="submit" variant="soft">Add</Button>
                </div>
            </form>
            <div className="mt-2"><Alert>{actionError}</Alert></div>
        </div>
    );
}
