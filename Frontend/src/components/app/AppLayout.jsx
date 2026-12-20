import { Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import AppNavbar from "./AppNavbar.jsx";
import Container from "../layout/Container.jsx";

export default function AppLayout() {
    const { user } = useAuth();
    const isAdmin = user?.role === "admin";

    return (
        <div
            data-theme={isAdmin ? "night" : user?.theme_mode || "day"}
            data-ambience={isAdmin ? "sage-calm" : user?.ambience || "soft-cream"}
            className="flex min-h-screen flex-col bg-cream text-ink"
        >
            <AppNavbar />
            <main className="flex-1 py-8">
                <Container>
                    <Outlet />
                </Container>
            </main>
        </div>
    );
}
