import { useState } from "react";
import Alert from "../ui/Alert.jsx";
import Button from "../ui/Button.jsx";
import Textarea from "../ui/Textarea.jsx";
import EntryImage from "./EntryImage.jsx";
import MoodSelector from "./MoodSelector.jsx";
import { createEntry, deleteEntry, updateEntry } from "../../api/journal.js";
import { validateJournalEntry } from "../../utils/validators.js";

export default function JournalForm({ date, entry, onSaved }) {
    const [form, setForm] = useState({
        mood: entry?.mood ?? 0,
        gratitude_note: entry?.gratitude_note ?? "",
        journal_text: entry?.journal_text ?? "",
    });
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState({ type: "error", text: "" });
    const [busy, setBusy] = useState(false);

    function setField(name, value) {
        setForm((current) => ({ ...current, [name]: value }));
        setErrors((current) => ({ ...current, [name]: undefined }));
        setMessage({ type: "error", text: "" });
    }

    async function handleSubmit(event) {
        event.preventDefault();
        const nextErrors = validateJournalEntry(form);
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;

        setBusy(true);
        try {
            if (entry) {
                await updateEntry(entry.id, form);
            } else {
                await createEntry({ ...form, entry_date: date });
            }
            onSaved("Entry saved.");
        } catch (error) {
            setMessage({ type: "error", text: error.message });
        } finally {
            setBusy(false);
        }
    }

    async function handleDelete() {
        setBusy(true);
        try {
            await deleteEntry(entry.id);
            onSaved("Entry deleted.");
        } catch (error) {
            setMessage({ type: "error", text: error.message });
            setBusy(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <MoodSelector value={form.mood} onChange={(value) => setField("mood", value)} error={errors.mood} />
            <Textarea
                id="gratitude_note"
                label="Gratitude"
                rows={2}
                placeholder="One thing you are grateful for"
                value={form.gratitude_note}
                onChange={(event) => setField("gratitude_note", event.target.value)}
                error={errors.gratitude_note}
            />
            <Textarea
                id="journal_text"
                label="Journal"
                rows={7}
                placeholder="Write about your day..."
                value={form.journal_text}
                onChange={(event) => setField("journal_text", event.target.value)}
                error={errors.journal_text}
            />
            {/* A picture needs a saved entry (it is stored against the entry id). */}
            {entry ? (
                <EntryImage entry={entry} onChanged={onSaved} />
            ) : (
                <p className="text-xs text-ink-soft">Save the entry first, then you can add a picture to it.</p>
            )}
            <Alert type={message.type}>{message.text}</Alert>
            <div className="flex flex-wrap gap-2">
                <Button type="submit" disabled={busy}>{entry ? "Update entry" : "Save entry"}</Button>
                {entry && (
                    <Button variant="soft" onClick={handleDelete} disabled={busy}>Delete entry</Button>
                )}
            </div>
        </form>
    );
}
