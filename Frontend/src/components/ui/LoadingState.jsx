import Alert from "./Alert.jsx";

export default function LoadingState({ loading, error, children }) {
    if (error) return <Alert>{error}</Alert>;
    if (loading) return <p className="py-6 text-sm text-ink-soft">Loading...</p>;
    return children;
}
