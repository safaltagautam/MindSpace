import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import Container from "../layout/Container.jsx";
import Avatar from "../ui/Avatar.jsx";
import Button from "../ui/Button.jsx";

const userLinks = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/journal", label: "Journal" },
    { to: "/habits", label: "Habits" },
    { to: "/water", label: "Water" },
    { to: "/calendar", label: "Calendar" },
    { to: "/stats", label: "Stats" },
    { to: "/saved-quotes", label: "Saved" },
    { to: "/profile", label: "Profile" },
];

const adminLinks = [
    { to: "/admin", label: "Dashboard", end: true },
    { to: "/admin/quotes", label: "Quotes" },
    { to: "/admin/prompts", label: "Prompts" },
    { to: "/admin/stats", label: "Weekly stats" },
    { to: "/admin/accounts", label: "Accounts" },
    { to: "/admin/profile", label: "Profile" },
];

export default function AppNavbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const isAdmin = user?.role === "admin";
    const links = isAdmin ? adminLinks : userLinks;

    async function handleLogout() {
        navigate("/", { replace: true });
        try {
            await logout();
        } catch (error) {
            window.alert(error.message || "Unable to log out. Please try again.");
        }
    }

    return (
        <header className="border-b border-line">
            <Container className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3">
                <div className="flex items-center gap-3">
                    <Link
                        to={isAdmin ? "/admin" : "/dashboard"}
                        className="text-xl font-bold tracking-tight text-brand-600"
                        aria-label="MindSpace dashboard"
                    >
                        MindSpace
                    </Link>
                    {isAdmin && (
                        <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-brand-700">
                            ADMIN
                        </span>
                    )}
                </div>

                <nav className="flex flex-wrap items-center gap-x-4 gap-y-1" aria-label="Main">
                    {links.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.end}
                            className={({ isActive }) => `text-sm font-semibold hover:text-brand-700 ${isActive ? "text-brand-700 underline decoration-2 underline-offset-8" : "text-ink-soft"}`}
                        >
                            {link.label}
                        </NavLink>
                    ))}
                    {isAdmin ? (
                        <>
                            <Avatar user={user} size="sm" />
                            <Button variant="soft" onClick={handleLogout} className="min-h-9 px-4">
                                Log out
                            </Button>
                        </>
                    ) : (
                        <Link to="/profile" aria-label="Open your profile">
                            <Avatar user={user} size="sm" />
                        </Link>
                    )}
                </nav>
            </Container>
        </header>
    );
}
