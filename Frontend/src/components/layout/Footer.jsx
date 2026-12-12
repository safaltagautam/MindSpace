import { Link } from "react-router-dom";
import Container from "./Container.jsx";

const year = new Date().getFullYear();

export default function Footer() {
    return (
        <footer className="py-6">
            <Container className="flex flex-col items-center justify-between gap-2 text-xs text-ink-soft sm:flex-row">
                <p>© {year} MindSpace. Your everyday wellbeing companion.</p>
                <Link to="/terms-and-conditions" className="font-medium hover:text-brand-700 hover:underline">
                    Terms and Conditions
                </Link>
            </Container>
        </footer>
    );
}
