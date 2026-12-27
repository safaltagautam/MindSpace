import { useEffect, useMemo } from "react";
import Avatar from "../ui/Avatar.jsx";
import { validateImageFile } from "../../utils/validators.js";

// Selects and previews a profile picture.
// Sends valid files to the parent and shows errors for invalid files.
export default function AvatarPicker({
    id = "avatar",
    file,
    person,
    inputKey = 0,
    onChange,
    onError,
    error,
}) {
    // Temporary browser address used only to preview the chosen image.
    const preview = useMemo(() => (file ? URL.createObjectURL(file) : ""), [file]);

    // Free the memory of the old preview when the file changes or the component closes.
    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    function handleChoose(event) {
        const chosen = event.target.files[0];
        if (!chosen) {
            onChange(null);
            return;
        }
        const message = validateImageFile(chosen);
        if (message) {
            onChange(null);
            onError(message);
            return;
        }
        onError("");
        onChange(chosen);
    }

    return (
        <div className="flex flex-col items-center gap-4 sm:flex-row">
            {preview ? (
                <img
                    src={preview}
                    alt="Preview of the chosen picture"
                    className="h-28 w-28 shrink-0 rounded-full object-cover ring-2 ring-brand-500"
                />
            ) : (
                <Avatar user={person ?? { name: "?" }} size="lg" />
            )}
            <div className="w-full">
                <input
                    key={inputKey}
                    id={id}
                    type="file"
                    accept="image/jpeg,image/png"
                    onChange={handleChoose}
                    aria-label="Choose a profile picture"
                    aria-invalid={Boolean(error)}
                    className="w-full text-sm text-ink-soft file:mr-4 file:min-h-11 file:cursor-pointer file:rounded-full file:border-0 file:bg-brand-500 file:px-4 file:font-semibold file:text-white hover:file:bg-brand-600"
                />
                 <p className="mt-1.5 text-xs text-ink-soft">JPG or PNG, up to 2 MB.</p>
                {error && <p className="mt-1 text-xs text-red-700" role="alert">{error}</p>}
            </div>
        </div>
    );
}
