import { Link } from "react-router-dom";
import Container from "../components/layout/Container.jsx";
import Button from "../components/ui/Button.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Forbidden() {
    const { user } = useAuth();
    const home = user?.role === "admin" ? "/admin" : user ? "/dashboard" : "/";
    const label = user ? "Back to my dashboard" : "Back to home";

    return (
        <section className="flex min-h-[60vh] items-center justify-center py-16">
            <Container className="text-center">
                <p className="text-7xl font-bold tracking-tight text-brand-500">403</p>
                <h1 className="mt-4 text-3xl font-bold text-ink">Access forbidden</h1>
                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-ink-soft">
                    Your account role does not have permission to open this page.
                </p>
                <div className="mt-7 flex justify-center">
                    <Button as={Link} to={home}>{label}</Button>
                </div>
            </Container>
        </section>
    );
}
