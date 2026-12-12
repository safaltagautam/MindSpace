import { useState } from "react";

export default function PasswordInput({
    id,
    name,
    label,
    error,
    hint,
    className = "",
    ...props
}) {
    const [visible, setVisible] = useState(false);

    return (
        <div className="flex flex-col gap-1.5">
            {label && (
                <label htmlFor={id} className="text-xs font-semibold text-ink">
                    {label}
                </label>
            )}
            <div className="relative">
                <input
                    id={id}
                    name={name}
                    type={visible ? "text" : "password"}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
                    className={`min-h-11 w-full rounded-full border bg-field px-4 py-2.5 pr-16 text-sm text-ink outline-none transition placeholder:text-slate-500 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${error ? "border-red-500" : "border-transparent"} ${className}`}
                    {...props}
                />
                <button
                    type="button"
                    onClick={() => setVisible((current) => !current)}
                    className="absolute inset-y-0 right-4 my-auto text-xs font-semibold text-brand-700 hover:text-ink"
                    aria-label={visible ? "Hide password" : "Show password"}
                >
                    {visible ? "Hide" : "Show"}
                </button>
            </div>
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
