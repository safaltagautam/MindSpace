import { useEffect } from "react";
import Button from "./Button.jsx";

export default function ConfirmDialog({
    title,
    message,
    confirmLabel = "Delete",
    busy = false,
    error = "",
    onConfirm,
    onCancel,
    children,
}) {
    useEffect(() => {
        function handleKey(event) {
            if (event.key === "Escape") onCancel();
        }
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [onCancel]);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
        >
            <div className="w-full max-w-sm rounded-3xl bg-card p-6 text-ink shadow-xl ring-1 ring-line">
                <h2 id="confirm-title" className="text-lg font-bold">{title}</h2>
                <p className="mt-2 text-sm text-ink-soft">{message}</p>
                {children}
                {error && <p className="mt-3 text-xs text-danger" role="alert">{error}</p>}
                <div className="mt-5 flex justify-end gap-2">
                    <Button variant="soft" onClick={onCancel} disabled={busy}>Cancel</Button>
                    <Button variant="danger" onClick={onConfirm} disabled={busy}>
                        {busy ? "Please wait..." : confirmLabel}
                    </Button>
                </div>
            </div>
        </div>
    );
}
