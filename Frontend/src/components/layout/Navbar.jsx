import { Link, NavLink } from "react-router-dom";
import Container from "./Container.jsx";

export default function Navbar() {
    return (
        <header>
            <Container className="flex min-h-16 items-center justify-between gap-4">
                <Link
                    to="/"
                    className="text-xl font-bold tracking-tight text-brand-600"
                    aria-label="MindSpace home"
                >
                    MindSpace
                </Link>

                <NavLink
                    to="/how-it-works"
                    className={({ isActive }) => `text-sm font-semibold hover:text-brand-700 ${isActive ? "text-brand-700" : "text-ink"}`}
                >
                    How it works
                </NavLink>
            </Container>
        </header>
    );
}
