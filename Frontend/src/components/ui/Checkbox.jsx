export default function Checkbox({ id, name, error, children, ...props }) {
    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex items-start gap-2.5 px-1">
                <input
                    id={id}
                    name={name}
                    type="checkbox"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${id}-error` : undefined}
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-brand-600"
                    {...props}
                />
                <label htmlFor={id} className="cursor-pointer text-xs leading-5 text-ink">
                    {children}
                </label>
            </div>
            {error && (
                <p id={`${id}-error`} className="px-2 text-xs text-red-700">
                    {error}
                </p>
            )}
        </div>
    );
}