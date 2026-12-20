export default function Card({ children, className = "" }) {
    return (
        <div className={`rounded-2xl bg-card p-5 ring-1 ring-line ${className}`}>
            {children}
        </div>
    );
}
