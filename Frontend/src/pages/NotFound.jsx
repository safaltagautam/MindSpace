import { Link } from "react-router-dom";
import Container from "../components/layout/Container.jsx";
import Button from "../components/ui/Button.jsx";

export default function NotFound() {
    return (
        <section className="flex min-h-[60vh] items-center justify-center py-16">
            <Container className="text-center">
                <p className="text-7xl font-bold tracking-tight text-brand-500">404</p>
                <h1 className="mt-4 text-3xl font-bold text-ink">Page not found</h1>
                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-ink-soft">
                    The page you are looking for does not exist or may have moved.
                </p>
                <div className="mt-7 flex justify-center">
                    <Button as={Link} to="/">Back to home</Button>
                </div>
            </Container>
        </section>
    );
}
