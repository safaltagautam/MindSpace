export default function Textarea({ id, label, error, hint, className = "", ...props }) {
    return (
        <div className="flex flex-col gap-1.5">
            {label && (
                <label htmlFor={id} className="text-xs font-semibold text-ink">
                    {label}
                </label>
            )}
            <textarea
                id={id}
                aria-invalid={Boolean(error)}
                className={`w-full resize-y rounded-2xl border bg-field px-4 py-3 text-sm text-ink outline-none transition placeholder:text-slate-500 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${error ? "border-red-500" : "border-transparent"} ${className}`}
                {...props}
            />
            {hint && !error && <p className="px-2 text-xs text-ink-soft">{hint}</p>}
            {error && <p className="px-2 text-xs text-danger">{error}</p>}
        </div>
    );
}
