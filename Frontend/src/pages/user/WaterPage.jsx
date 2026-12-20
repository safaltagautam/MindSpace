import { useCallback, useState } from "react";
import PageHeader from "../../components/app/PageHeader.jsx";
import WaterRing from "../../components/water/WaterRing.jsx";
import Alert from "../../components/ui/Alert.jsx";
import Button from "../../components/ui/Button.jsx";
import Card from "../../components/ui/Card.jsx";
import Icon from "../../components/ui/Icon.jsx";
import LoadingState from "../../components/ui/LoadingState.jsx";
import { useApi } from "../../hooks/useApi.js";
import { addWater, deleteWater, getWaterDay, updateWater } from "../../services/waterService.js";
import { formatTime, todayString } from "../../utils/dates.js";
import { validateGlasses } from "../../utils/validators.js";

export default function WaterPage() {
    const today = todayString();
    const load = useCallback(() => getWaterDay(today), [today]);
    const { data, loading, error, reload } = useApi(load);
    const [editingId, setEditingId] = useState(null);
    const [editValue, setEditValue] = useState("1");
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

    async function handleSaveEdit(event, id) {
        event.preventDefault();
        const message = validateGlasses(editValue);
        if (message) {
            setActionError(message);
            return;
        }
        await run(() => updateWater(id, Number(editValue)));
        setEditingId(null);
    }

    return (
        <div>
            <PageHeader title="Water Tracker" subtitle="Every glass counts. Log them as you go." />

            <div className="grid gap-6 lg:grid-cols-2">
                <Card className="text-center">
                    <LoadingState loading={loading} error={error}>
                        {data && (
                            <>
                                <WaterRing total={data.total} target={data.target} />
                                <p className="mt-4 text-sm text-ink-soft">
                                    {data.total >= data.target
                                        ? "You reached today's goal. Nicely done!"
                                        : `${data.target - data.total} more to reach today's goal`}
                                </p>
                                <Button className="mt-4" onClick={() => run(() => addWater(1, today))}>
                                    + 1 glass
                                </Button>
                            </>
                        )}
                    </LoadingState>
                </Card>

                <Card>
                    <h2 className="text-base font-bold">Today&apos;s log</h2>
                    <LoadingState loading={loading} error={error}>
                        <ul className="mt-3 divide-y divide-line">
                            {data?.logs.length === 0 && (
                                <li className="py-3 text-sm text-ink-soft">Nothing logged yet today.</li>
                            )}
                            {data?.logs.map((log) => (
                                <li key={log.id} className="flex items-center gap-3 py-3">
                                    <span className="w-20 text-sm text-ink-soft">{formatTime(log.created_at)}</span>
                                    {editingId === log.id ? (
                                        <form onSubmit={(event) => handleSaveEdit(event, log.id)} className="flex flex-1 items-center gap-2">
                                            <input
                                                type="number"
                                                min="1"
                                                max="30"
                                                aria-label="Glasses"
                                                value={editValue}
                                                onChange={(event) => setEditValue(event.target.value)}
                                                className="min-h-9 w-20 rounded-full bg-field px-3 text-sm text-ink outline-none"
                                            />
                                            <Button type="submit" variant="soft" className="min-h-9 px-3">Save</Button>
                                            <Button variant="ghost" className="min-h-9 px-3" onClick={() => setEditingId(null)}>Cancel</Button>
                                        </form>
                                    ) : (
                                        <>
                                            <span className="flex-1 text-sm font-semibold">
                                                {log.glasses} {log.glasses === 1 ? "glass" : "glasses"}
                                            </span>
                                            <button
                                                type="button"
                                                aria-label="Edit this log"
                                                className="text-ink-soft hover:text-brand-700"
                                                onClick={() => {
                                                    setEditingId(log.id);
                                                    setEditValue(String(log.glasses));
                                                    setActionError("");
                                                }}
                                            >
                                                <Icon name="edit" className="h-4 w-4" />
                                            </button>
                                            <button
                                                type="button"
                                                aria-label="Delete this log"
                                                className="text-ink-soft hover:text-danger"
                                                onClick={() => run(() => deleteWater(log.id))}
                                            >
                                                <Icon name="trash" className="h-4 w-4" />
                                            </button>
                                        </>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </LoadingState>
                    <div className="mt-2"><Alert>{actionError}</Alert></div>
                </Card>
            </div>
        </div>
    );
}
