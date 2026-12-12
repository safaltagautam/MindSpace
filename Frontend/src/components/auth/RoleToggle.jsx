const options = [
    { value: "user", label: "User" },
    { value: "admin", label: "Admin" },
];


export default function RoleToggle({ value, onChange, name = "role" }) {
    return (
        <fieldset>
            <legend className="sr-only">Account type</legend>
            <div className="grid grid-cols-2 gap-1 rounded-full bg-field p-1">
                {options.map((option) => (
                    <label
                        key={option.value}
                        className={`flex min-h-9 cursor-pointer items-center justify-center rounded-full text-xs font-semibold transition-colors has-focus-visible:ring-2 has-focus-visible:ring-brand-500 ${
                            value === option.value
                                ? "bg-brand-500 text-white"
                                : "text-ink hover:text-brand-700"
                        }`}
                    >
                        <input
                            type="radio"
                            name={name}
                            value={option.value}
                            checked={value === option.value}
                            onChange={onChange}
                            className="sr-only"
                        />
                        {option.label}
                    </label>
                ))}
            </div>
        </fieldset>
    );
}
