import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import Container from "./Container.jsx";
import Button from "../ui/Button.jsx";

const sectionLinks = [
    { label: "Features", hash: "#features" },
    { label: "How it works", hash: "#how-it-works" },
    { label: "Contact", hash: "#contact" },
];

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
            <Container className="flex min-h-16 flex-wrap items-center justify-between gap-x-4 gap-y-2 py-2">
                <Link
                    to="/"
                    className="flex items-center gap-2 text-xl font-bold tracking-tight text-brand-700"
                    aria-label="MindSpace home"
                >
                    <img src="/favicon.svg" alt="" className="h-8 w-8" />
                    MindSpace
                </Link>

                <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-6" aria-label="Main">
                    {sectionLinks.map((link) => (
                        <Link
                            key={link.hash}
                            to={{ pathname: "/", hash: link.hash }}
                            className="text-sm font-semibold text-ink hover:text-brand-700"
                        >
                            {link.label}
                        </Link>
                    ))}
                    {!isLoading && !user && (
                        <>
                            <NavLink
                                to="/login"
                                className={({ isActive }) => `text-sm font-semibold hover:text-brand-700 ${isActive ? "text-brand-700" : "text-ink"}`}
                            >
                                Log in
                            </NavLink>
                            <Button as={Link} to="/register" className="min-h-9 px-5">
                                Get started
                            </Button>
                        </>
                    )}
                    {!isLoading && user && (
                        <>
                            <span className="hidden max-w-40 truncate text-sm text-ink-soft md:inline">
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
