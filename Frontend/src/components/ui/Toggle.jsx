export default function Toggle({ label, checked, onChange }) {
    return (
        <label className="flex cursor-pointer items-center justify-between gap-4 py-2">
            <span className="text-sm">{label}</span>
            <input type="checkbox" role="switch" checked={checked} onChange={onChange} className="peer sr-only" />
            <span
                aria-hidden="true"
                className={`relative h-6 w-11 rounded-full transition peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500 ${checked ? "bg-brand-500" : "bg-field"}`}
            >
                <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${checked ? "left-[1.375rem]" : "left-0.5"}`} />
            </span>
        </label>
    );
}
