const styles = {
    error: "bg-red-50 text-red-800",
    success: "bg-brand-50 text-brand-900",
};

export default function Alert({ type = "error", children }) {
    if (!children) return null;
    return (
        <div
            role={type === "error" ? "alert" : "status"}
            className={`rounded-2xl p-3 text-xs ${styles[type]}`}
        >
            {children}
        </div>
    );
}
