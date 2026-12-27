import { useState } from "react";
import PageHeader from "../components/app/PageHeader.jsx";
import Alert from "../components/ui/Alert.jsx";
import Button from "../components/ui/Button.jsx";
import Card from "../components/ui/Card.jsx";
import ConfirmDialog from "../components/ui/ConfirmDialog.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import Icon from "../components/ui/Icon.jsx";
import LoadingState from "../components/ui/LoadingState.jsx";
import Textarea from "../components/ui/Textarea.jsx";
import { useApi } from "../hooks/useApi.js";
import { deleteSavedQuote, listSavedQuotes, updateSavedQuote } from "../api/savedQuotes.js";
import emptyQuotes from "../assets/empty-quotes.svg";
import { formatDate } from "../utils/dates.js";
import { validateSavedNote } from "../utils/validators.js";

// User-side CRUD page: read the saved quotes, edit the personal note, remove a quote.
// (Create happens on the "Save quote" button of the quote card.)
export default function SavedQuotes() {
    const { data: saved, loading, error, reload } = useApi(listSavedQuotes);
    const [editingId, setEditingId] = useState(null);
    const [note, setNote] = useState("");
    const [noteError, setNoteError] = useState("");
    const [message, setMessage] = useState({ type: "success", text: "" });
    const [busy, setBusy] = useState(false);
    const [toDelete, setToDelete] = useState(null);

    function startEdit(item) {
        setEditingId(item.id);
        setNote(item.note);
        setNoteError("");
        setMessage({ type: "success", text: "" });
    }

    async function handleSaveNote() {
        const problem = validateSavedNote(note);
        setNoteError(problem);
        if (problem) return;

        setBusy(true);
        try {
            await updateSavedQuote(editingId, note.trim());
            setEditingId(null);
            setMessage({ type: "success", text: "Note saved." });
            reload();
        } catch (failure) {
            setMessage({ type: "error", text: failure.message });
        } finally {
            setBusy(false);
        }
    }

    async function handleDelete() {
        setBusy(true);
        try {
            await deleteSavedQuote(toDelete.id);
            setMessage({ type: "success", text: "Quote removed from your list." });
            reload();
        } catch (failure) {
            setMessage({ type: "error", text: failure.message });
        } finally {
            setBusy(false);
            setToDelete(null);
        }
    }

    return (
        <div>
            <PageHeader title="Saved Quotes" subtitle="Words worth coming back to, with your own notes." />

            <div className="mb-4">
                <Alert type={message.type}>{message.text}</Alert>
            </div>

            <LoadingState loading={loading} error={error}>
                {saved?.length === 0 ? (
                    <Card>
                        <EmptyState
                            image={emptyQuotes}
                            title="No saved quotes yet"
                            text="Press “Save quote” under the quote of the day and it will appear here."
                        />
                    </Card>
                ) : (
                    <ul className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
                        {saved?.map((item) => (
                            <li key={item.id} className="flex flex-col rounded-2xl bg-quote p-5 text-quote-ink">
                                <p className="text-base font-medium leading-relaxed">“{item.quote_text}”</p>
                                {item.author && <p className="mt-2 text-xs opacity-80">— {item.author}</p>}

                                {editingId === item.id ? (
                                    <div className="mt-4 space-y-3 rounded-xl bg-card p-3 text-ink">
                                        <Textarea
                                            id={`note-${item.id}`}
                                            label="Your note"
                                            rows={3}
                                            value={note}
                                            onChange={(event) => {
                                                setNote(event.target.value);
                                                setNoteError("");
                                            }}
                                            error={noteError}
                                        />
                                        <div className="flex gap-2">
                                            <Button onClick={handleSaveNote} disabled={busy} className="min-h-9">Save note</Button>
                                            <Button variant="ghost" onClick={() => setEditingId(null)} className="min-h-9">Cancel</Button>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="mt-4 rounded-xl bg-card/60 px-3 py-2 text-xs text-ink">
                                        {item.note || "No note yet."}
                                    </p>
                                )}

                                <div className="mt-4 flex items-center justify-between text-xs opacity-80">
                                    <span>Saved {formatDate(item.created_at)}</span>
                                    <span className="flex gap-3">
                                        <button type="button" onClick={() => startEdit(item)} aria-label="Edit note" className="hover:opacity-70">
                                            <Icon name="edit" className="h-4 w-4" />
                                        </button>
                                        <button type="button" onClick={() => setToDelete(item)} aria-label="Remove quote" className="hover:opacity-70">
                                            <Icon name="trash" className="h-4 w-4" />
                                        </button>
                                    </span>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </LoadingState>

            {toDelete && (
                <ConfirmDialog
                    title="Remove this quote?"
                    message="It will be removed from your saved list, along with your note."
                    confirmLabel="Remove"
                    busy={busy}
                    onConfirm={handleDelete}
                    onCancel={() => setToDelete(null)}
                />
            )}
        </div>
    );
}
