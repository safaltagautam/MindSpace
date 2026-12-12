export default function Input({
    id,
    name,
    label,
    error,
    hint,
    className = "",
    ...props
}) {
    return (
        <div className="flex flex-col gap-1.5">
            {label && (
                <label htmlFor={id} className="text-xs font-semibold text-ink">
                    {label}
                </label>
            )}
            <input
                id={id}
                name={name}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
                className={`min-h-11 w-full rounded-full border bg-field px-4 py-2.5 text-sm text-ink outline-none transition placeholder:text-slate-500 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${error ? "border-red-500" : "border-transparent"} ${className}`}
                {...props}
            />
            {hint && !error && (
                <p id={`${id}-hint`} className="px-2 text-xs text-ink-soft">{hint}</p>
            )}
            {error && (
                <p id={`${id}-error`} className="px-2 text-xs text-red-700">
                    {error}
                </p>
            )}
        </div>
    );
}
