import { useState } from "react";
import Alert from "../ui/Alert.jsx";
import Button from "../ui/Button.jsx";
import { removeEntryImage, uploadEntryImage } from "../../api/journal.js";
import { journalImageUrl } from "../../utils/urls.js";
import { validateImageFile } from "../../utils/validators.js";

// Optional picture attached to one saved journal entry.
// Uploading or removing happens straight away (no need to press "Update entry").
//  - entry:     the saved entry (needs id and has_image)
//  - onChanged: tells the page to reload the entry, with a message to show
export default function EntryImage({ entry, onChanged }) {
    const [file, setFile] = useState(null);
    const [inputKey, setInputKey] = useState(0);
    const [version, setVersion] = useState(0);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    function handleChoose(event) {
        const chosen = event.target.files[0] ?? null;
        const message = validateImageFile(chosen);
        setError(message);
        setFile(message ? null : chosen);
    }

    async function handleUpload() {
        setBusy(true);
        setError("");
        try {
            const form = new FormData();
            form.append("image", file); // backend field name for journal pictures
            await uploadEntryImage(entry.id, form);
            setFile(null);
            setInputKey((key) => key + 1);
            setVersion((current) => current + 1); // forces the <img> to reload
            onChanged("Picture added to your entry.");
        } catch (failure) {
            setError(failure.message);
        } finally {
            setBusy(false);
        }
    }

    async function handleRemove() {
        setBusy(true);
        setError("");
        try {
            await removeEntryImage(entry.id);
            setVersion((current) => current + 1);
            onChanged("Picture removed from your entry.");
        } catch (failure) {
            setError(failure.message);
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="space-y-3 rounded-2xl bg-field/60 p-4">
            <p className="text-xs font-semibold text-ink">Picture for this day (optional)</p>
            {entry.has_image && (
                <img
                    src={journalImageUrl(entry.id, version)}
                    alt="Attached to your journal entry"
                    loading="lazy"
                    className="max-h-72 w-full rounded-2xl object-cover"
                />
            )}
            <input
                key={inputKey}
                type="file"
                accept="image/jpeg,image/png"
                onChange={handleChoose}
                aria-label="Choose a picture for this entry"
                className="w-full text-sm text-ink-soft file:mr-4 file:min-h-9 file:cursor-pointer file:rounded-full file:border-0 file:bg-brand-500 file:px-4 file:font-semibold file:text-white hover:file:bg-brand-600"
            />
            <Alert>{error}</Alert>
            <div className="flex flex-wrap gap-2">
                <Button variant="soft" onClick={handleUpload} disabled={!file || busy} className="min-h-9">
                    {entry.has_image ? "Replace picture" : "Add picture"}
                </Button>
                {entry.has_image && (
                    <Button variant="ghost" onClick={handleRemove} disabled={busy} className="min-h-9">
                        Remove picture
                    </Button>
                )}
            </div>
        </div>
    );
}
