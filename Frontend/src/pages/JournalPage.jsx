import { useCallback, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageHeader from "../components/app/PageHeader.jsx";
import GoalList from "../components/journal/GoalList.jsx";
import JournalForm from "../components/journal/JournalForm.jsx";
import PromptCard from "../components/journal/PromptCard.jsx";
import QuoteCard from "../components/quotes/QuoteCard.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import Alert from "../components/ui/Alert.jsx";
import Card from "../components/ui/Card.jsx";
import Input from "../components/ui/Input.jsx";
import LoadingState from "../components/ui/LoadingState.jsx";
import { useApi } from "../hooks/useApi.js";
import { useDebounce } from "../hooks/useDebounce.js";
import { listEntries } from "../api/journal.js";
import { getQuoteOfTheDay } from "../api/stats.js";
import emptyJournal from "../assets/empty-journal.svg";
import { MOOD_COLORS, MOODS } from "../utils/constants.js";
import { formatDate, todayString } from "../utils/dates.js";

export default function JournalPage() {
    const [params, setParams] = useSearchParams();
    const date = params.get("date") || todayString();
    const [search, setSearch] = useState("");
    const [notice, setNotice] = useState({ date: "", text: "" });

    const loadDay = useCallback(() => listEntries({ from: date, to: date }), [date]);
    // Search the API only after the user stops typing for a moment.
    const debouncedSearch = useDebounce(search, 400);
    const loadAll = useCallback(() => listEntries({ search: debouncedSearch.trim() }), [debouncedSearch]);
    const day = useApi(loadDay);
    const all = useApi(loadAll);
    const quote = useApi(getQuoteOfTheDay);

    const entry = day.data?.[0];

    function handleSaved(text) {
        setNotice({ date, text });
        day.reload();
        all.reload();
    }

    return (
        <div>
            <PageHeader title="Daily Journal" subtitle={formatDate(date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}>
                <div className="w-44">
                    <Input
                        id="entry-date"
                        type="date"
                        aria-label="Entry date"
                        max={todayString()}
                        value={date}
                        onChange={(event) => event.target.value && setParams({ date: event.target.value })}
                    />
                </div>
            </PageHeader>

            <div className="grid gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                    <Card>
                        {notice.date === date && <div className="mb-4"><Alert type="success">{notice.text}</Alert></div>}
                        <LoadingState loading={day.loading} error={day.error}>
                            <JournalForm key={`${date}-${entry ? "saved" : "new"}`} date={date} entry={entry} onSaved={handleSaved} />
                        </LoadingState>
                    </Card>

                    <Card>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <h2 className="text-base font-bold">Past entries</h2>
                            <div className="w-56">
                                <Input
                                    id="entry-search"
                                    type="search"
                                    aria-label="Search entries"
                                    placeholder="Search your entries"
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                />
                            </div>
                        </div>
                        <LoadingState loading={all.loading} error={all.error}>
                            <ul className="mt-3 divide-y divide-line">
                                {all.data?.length === 0 && (
                                    <li>
                                        <EmptyState
                                            image={emptyJournal}
                                            title="No entries found"
                                            text="Write today's entry and it will show up here."
                                        />
                                    </li>
                                )}
                                {all.data?.slice(0, 10).map((item) => (
                                    <li key={item.id}>
                                        <button
                                            type="button"
                                            onClick={() => setParams({ date: item.entry_date })}
                                            className="flex w-full items-center gap-3 py-3 text-left hover:text-brand-700"
                                        >
                                            <span className={`h-3 w-3 shrink-0 rounded-full ${MOOD_COLORS[item.mood]}`} />
                                            <span className="w-28 shrink-0 text-sm font-semibold">{formatDate(item.entry_date)}</span>
                                            <span className="hidden w-16 shrink-0 text-xs text-ink-soft sm:inline">
                                                {MOODS[item.mood - 1].label}
                                            </span>
                                            <span className="truncate text-sm text-ink-soft">{item.journal_text || item.gratitude_note || "—"}</span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </LoadingState>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card>
                        <GoalList key={date} date={date} />
                    </Card>
                    <PromptCard />
                    <LoadingState loading={quote.loading} error={quote.error}>
                        <QuoteCard quote={quote.data?.quote} canSave />
                    </LoadingState>
                </div>
            </div>
        </div>
    );
}
