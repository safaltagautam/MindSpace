import { useState } from "react";
import PageHeader from "../../components/app/PageHeader.jsx";
import Alert from "../../components/ui/Alert.jsx";
import Button from "../../components/ui/Button.jsx";
import Card from "../../components/ui/Card.jsx";
import ChoiceGroup from "../../components/ui/ChoiceGroup.jsx";
import ConfirmDialog from "../../components/ui/ConfirmDialog.jsx";
import Icon from "../../components/ui/Icon.jsx";
import Input from "../../components/ui/Input.jsx";
import LoadingState from "../../components/ui/LoadingState.jsx";
import Textarea from "../../components/ui/Textarea.jsx";
import { useApi } from "../../hooks/useApi.js";
import { createQuote, deleteQuote, listQuotes, updateQuote } from "../../services/adminService.js";
import { formatDate } from "../../utils/dates.js";
import { validateQuote } from "../../utils/validators.js";

const AUDIENCES = [
    { value: "all", label: "All users" },
    { value: "active", label: "Active users" },
];

const emptyForm = { quote_text: "", author: "", audience: "all" };

export default function AdminQuotes() {
    const { data: quotes, loading, error, reload } = useApi(listQuotes);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState({ type: "success", text: "" });
    const [busy, setBusy] = useState(false);
    const [toDelete, setToDelete] = useState(null);

    function setField(name, value) {
        setForm((current) => ({ ...current, [name]: value }));
        setErrors((current) => ({ ...current, [name]: undefined }));
        setMessage({ type: "success", text: "" });
    }

    function resetForm() {
        setForm(emptyForm);
        setEditingId(null);
        setErrors({});
    }

    async function handleSave(status) {
        const nextErrors = validateQuote(form);
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;

        setBusy(true);
        try {
            const payload = {
                quote_text: form.quote_text.trim(),
                author: form.author.trim(),
                audience: form.audience,
                status,
            };
            if (editingId) {
                await updateQuote(editingId, payload);
            } else {
                await createQuote(payload);
            }
            setMessage({
                type: "success",
                text: status === "published" ? "Quote sent to users." : "Quote saved as a draft.",
            });
            resetForm();
            reload();
        } catch (failure) {
            setMessage({ type: "error", text: failure.message });
        } finally {
            setBusy(false);
        }
    }

    function startEdit(quote) {
        setEditingId(quote.id);
        setForm({ quote_text: quote.quote_text, author: quote.author, audience: quote.audience });
        setErrors({});
        setMessage({ type: "success", text: "" });
    }

    async function handleDelete() {
        setBusy(true);
        try {
            await deleteQuote(toDelete.id);
            if (editingId === toDelete.id) resetForm();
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
            <PageHeader title="Motivational Quotes" subtitle="Write a quote and send it to users." />

            <div className="grid gap-6 lg:grid-cols-2">
                <Card className="space-y-4">
                    <h2 className="text-base font-bold">{editingId ? "Edit quote" : "New quote"}</h2>
                    <Textarea
                        id="quote_text"
                        label="Quote"
                        rows={4}
                        placeholder="Every small step you take today is still progress."
                        value={form.quote_text}
                        onChange={(event) => setField("quote_text", event.target.value)}
                        error={errors.quote_text}
                    />
                    <Input
                        id="quote_author"
                        label="Author (optional)"
                        placeholder="MindSpace Team"
                        value={form.author}
                        onChange={(event) => setField("author", event.target.value)}
                        error={errors.author}
                    />
                    <ChoiceGroup
                        legend="Send to"
                        name="audience"
                        options={AUDIENCES}
                        value={form.audience}
                        onChange={(value) => setField("audience", value)}
                    />
                    <Alert type={message.type}>{message.text}</Alert>
                    <div className="flex flex-wrap gap-2">
                        <Button onClick={() => handleSave("published")} disabled={busy}>
                            {editingId ? "Update and send" : "Send now"}
                        </Button>
                        <Button variant="soft" onClick={() => handleSave("draft")} disabled={busy}>Save draft</Button>
                        {editingId && <Button variant="ghost" onClick={resetForm}>Cancel edit</Button>}
                    </div>
                </Card>

                <Card>
                    <h2 className="text-base font-bold">Quote library</h2>
                    <LoadingState loading={loading} error={error}>
                        <ul className="mt-3 divide-y divide-line">
                            {quotes?.length === 0 && <li className="py-3 text-sm text-ink-soft">No quotes yet.</li>}
                            {quotes?.map((quote) => (
                                <li key={quote.id} className="flex items-start gap-3 py-3">
                                    <div className="min-w-0 flex-1">
                                        <p className="break-words text-sm font-semibold">{quote.quote_text}</p>
                                        <p className="mt-1 text-xs text-ink-soft">
                                            {quote.author ? `${quote.author} · ` : ""}
                                            {quote.audience === "all" ? "All users" : "Active users"} · {formatDate(quote.created_at)}
                                            <span className={`ml-2 rounded-full px-2 py-0.5 text-[11px] font-semibold ${quote.status === "published" ? "bg-brand-50 text-brand-700" : "bg-field text-ink-soft"}`}>
                                                {quote.status === "published" ? "Sent" : "Draft"}
                                            </span>
                                        </p>
                                    </div>
                                    <button type="button" onClick={() => startEdit(quote)} aria-label="Edit quote" className="text-ink-soft hover:text-brand-700">
                                        <Icon name="edit" className="h-4 w-4" />
                                    </button>
                                    <button type="button" onClick={() => setToDelete(quote)} aria-label="Delete quote" className="text-ink-soft hover:text-danger">
                                        <Icon name="trash" className="h-4 w-4" />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </LoadingState>
                </Card>
            </div>

            {toDelete && (
                <ConfirmDialog
                    title="Delete this quote?"
                    message="The quote will be removed from the library. This cannot be undone."
                    confirmLabel="Delete quote"
                    busy={busy}
                    onConfirm={handleDelete}
                    onCancel={() => setToDelete(null)}
                />
            )}
        </div>
    );
}
