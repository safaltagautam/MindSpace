const variants = {
    primary: "bg-brand-500 text-white hover:bg-brand-600 focus-visible:ring-brand-500",
    light: "bg-white text-ink hover:bg-brand-50 focus-visible:ring-brand-500",
    outline: "border border-brand-500 text-brand-700 hover:bg-brand-50 focus-visible:ring-brand-500",
    ghost: "text-ink-soft hover:bg-black/5 focus-visible:ring-brand-500",
    soft: "bg-brand-50 text-brand-700 hover:bg-brand-100 focus-visible:ring-brand-500",
    danger: "bg-danger text-white hover:opacity-90 focus-visible:ring-danger",
};

export default function Button({
    as: Component = "button",
    variant = "primary",
    className = "",
    children,
    type = "button",
    ...props
}) {
    return (
        <Component
            type={Component === "button" ? type : undefined}
            className={`inline-flex min-h-11 items-center justify-center rounded-full px-6 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant] ?? variants.primary} ${className}`}
            {...props}
        >
            {children}
        </Component>
    );
}
