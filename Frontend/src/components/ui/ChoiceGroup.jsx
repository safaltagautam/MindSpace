export default function ChoiceGroup({ legend, options, value, onChange, name }) {
    return (
        <fieldset>
            <legend className="text-xs font-semibold text-ink">{legend}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
                {options.map((option) => (
                    <label
                        key={option.value}
                        className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition focus-within:ring-2 focus-within:ring-brand-500 ${value === option.value ? "bg-brand-500 text-white" : "bg-field text-ink hover:bg-brand-100"}`}
                    >
                        <input
                            type="radio"
                            name={name}
                            value={option.value}
                            checked={value === option.value}
                            onChange={() => onChange(option.value)}
                            className="sr-only"
                        />
                        {option.label}
                    </label>
                ))}
            </div>
        </fieldset>
    );
}
