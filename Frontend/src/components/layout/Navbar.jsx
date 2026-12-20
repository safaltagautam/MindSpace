import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import Container from "./Container.jsx";
import Button from "../ui/Button.jsx";

export default function Navbar() {
    const { user, isLoading, logout } = useAuth();
    const navigate = useNavigate();

    async function handleLogout() {
        navigate("/", { replace: true });
        try {
            await logout();
        } catch (error) {
            window.alert(error.message || "Unable to log out. Please try again.");
        }
    }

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

                <nav className="flex items-center gap-3 sm:gap-5" aria-label="Main">
                    <NavLink
                        to="/how-it-works"
                        className={({ isActive }) => `text-sm font-semibold hover:text-brand-700 ${isActive ? "text-brand-700" : "text-ink"}`}
                    >
                        How it works
                    </NavLink>
                    {!isLoading && user && (
                        <>
                            <span className="hidden max-w-40 truncate text-sm text-ink-soft sm:inline">
                                Hi, {user.name}
                            </span>
                            <NavLink
                                to={user.role === "admin" ? "/admin" : "/dashboard"}
                                className={({ isActive }) => `text-sm font-semibold hover:text-brand-700 ${isActive ? "text-brand-700" : "text-ink"}`}
                            >
                                Dashboard
                            </NavLink>
                            <Button variant="light" onClick={handleLogout} className="min-h-9 px-4">
                                Log out
                            </Button>
                        </>
                    )}
                </nav>
            </Container>
        </header>
    );
}
