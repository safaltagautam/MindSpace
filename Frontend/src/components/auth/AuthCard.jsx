
export default function AuthCard({ subtitle, children, footer }) {
    return (
        <section className="mx-auto w-full max-w-sm rounded-3xl bg-auth-card p-6 shadow-sm ring-1 ring-black/5 sm:p-7">
            <p className="text-xl font-bold tracking-tight text-brand-600">MindSpace</p>
            <h1 className="mt-1 text-sm text-ink-soft">{subtitle}</h1>
            <div className="mt-4">{children}</div>
            {footer && <div className="mt-5 space-y-2 text-xs text-ink-soft">{footer}</div>}
        </section>
    );
}
