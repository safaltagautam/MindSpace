import { useCallback, useState } from "react";
import PageHeader from "../components/app/PageHeader.jsx";
import Alert from "../components/ui/Alert.jsx";
import Button from "../components/ui/Button.jsx";
import Card from "../components/ui/Card.jsx";
import ConfirmDialog from "../components/ui/ConfirmDialog.jsx";
import Icon from "../components/ui/Icon.jsx";
import Input from "../components/ui/Input.jsx";
import LoadingState from "../components/ui/LoadingState.jsx";
import Textarea from "../components/ui/Textarea.jsx";
import { useApi } from "../hooks/useApi.js";
import { useDebounce } from "../hooks/useDebounce.js";
import { createPrompt, deletePrompt, listPrompts, updatePrompt } from "../api/prompts.js";
import { formatDate } from "../utils/dates.js";
import { validatePromptText } from "../utils/validators.js";

// Admin-side CRUD page for the journal prompts users see on the journal page.
export default function AdminPrompts() {
    const [search, setSearch] = useState("");
    // Wait until the admin stops typing before asking the API.
    const debouncedSearch = useDebounce(search, 400);
    const load = useCallback(() => listPrompts(debouncedSearch.trim()), [debouncedSearch]);
    const { data: prompts, loading, error, reload } = useApi(load);

    const [text, setText] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [textError, setTextError] = useState("");
    const [message, setMessage] = useState({ type: "success", text: "" });
    const [busy, setBusy] = useState(false);
    const [toDelete, setToDelete] = useState(null);

    function resetForm() {
        setText("");
        setEditingId(null);
        setTextError("");
    }

    // status is "published" (users can see it) or "draft" (hidden from users).
    async function handleSave(status) {
        const problem = validatePromptText(text);
        setTextError(problem);
        if (problem) return;

        setBusy(true);
        try {
            const payload = { prompt_text: text.trim(), status };
            if (editingId) {
                await updatePrompt(editingId, payload);
            } else {
                await createPrompt(payload);
            }
            setMessage({
                type: "success",
                text: status === "published" ? "Prompt published." : "Prompt saved as a draft.",
            });
            resetForm();
            reload();
        } catch (failure) {
            // A duplicate prompt comes back from the API as a readable message.
            setMessage({ type: "error", text: failure.message });
        } finally {
            setBusy(false);
        }
    }

    function startEdit(prompt) {
        setEditingId(prompt.id);
        setText(prompt.prompt_text);
        setTextError("");
        setMessage({ type: "success", text: "" });
    }

    async function handleDelete() {
        setBusy(true);
        try {
            await deletePrompt(toDelete.id);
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
            <PageHeader title="Journal Prompts" subtitle="Write the questions users see on their journal page." />

            <div className="grid gap-6 lg:grid-cols-2">
                <Card className="space-y-4">
                    <h2 className="text-base font-bold">{editingId ? "Edit prompt" : "New prompt"}</h2>
                    <Textarea
                        id="prompt_text"
                        label="Prompt"
                        rows={3}
                        placeholder="What is one small thing that made you smile today?"
                        value={text}
                        onChange={(event) => {
                            setText(event.target.value);
                            setTextError("");
                        }}
                        error={textError}
                    />
                    <Alert type={message.type}>{message.text}</Alert>
                    <div className="flex flex-wrap gap-2">
                        <Button onClick={() => handleSave("published")} disabled={busy}>
                            {editingId ? "Update and publish" : "Publish"}
                        </Button>
                        <Button variant="soft" onClick={() => handleSave("draft")} disabled={busy}>Save draft</Button>
                        {editingId && <Button variant="ghost" onClick={resetForm}>Cancel edit</Button>}
                    </div>
                </Card>

                <Card className="space-y-3">
                    <h2 className="text-base font-bold">Prompt library</h2>
                    <Input
                        id="prompt-search"
                        type="search"
                        aria-label="Search prompts"
                        placeholder="Search prompts"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                    <LoadingState loading={loading} error={error}>
                        <ul className="divide-y divide-line">
                            {prompts?.length === 0 && <li className="py-3 text-sm text-ink-soft">No prompts found.</li>}
                            {prompts?.map((prompt) => (
                                <li key={prompt.id} className="flex items-start gap-3 py-3">
                                    <div className="min-w-0 flex-1">
                                        <p className="break-words text-sm font-semibold">{prompt.prompt_text}</p>
                                        <p className="mt-1 text-xs text-ink-soft">
                                            {formatDate(prompt.created_at)}
                                            <span className={`ml-2 rounded-full px-2 py-0.5 text-[11px] font-semibold ${prompt.status === "published" ? "bg-brand-50 text-brand-700" : "bg-field text-ink-soft"}`}>
                                                {prompt.status === "published" ? "Published" : "Draft"}
                                            </span>
                                        </p>
                                    </div>
                                    <button type="button" onClick={() => startEdit(prompt)} aria-label="Edit prompt" className="text-ink-soft hover:text-brand-700">
                                        <Icon name="edit" className="h-4 w-4" />
                                    </button>
                                    <button type="button" onClick={() => setToDelete(prompt)} aria-label="Delete prompt" className="text-ink-soft hover:text-danger">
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
                    title="Delete this prompt?"
                    message="The prompt will be removed from the library. This cannot be undone."
                    confirmLabel="Delete prompt"
                    busy={busy}
                    onConfirm={handleDelete}
                    onCancel={() => setToDelete(null)}
                />
            )}
        </div>
    );
}
