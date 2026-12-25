import { useEffect } from "react";
import {
    BrowserRouter,
    Navigate,
    Route,
    Routes,
    useLocation,
} from "react-router-dom";

import { AuthProvider } from "./context/AuthProvider.jsx";
import Layout from "./components/layout/Layout.jsx";
import AuthLayout from "./components/layout/AuthLayout.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import HowItWorks from "./pages/HowItWorks.jsx";
import TermsAndConditions from "./pages/TermsAndConditions.jsx";
import Dashboard from "./pages/user/Dashboard.jsx";
import JournalPage from "./pages/user/JournalPage.jsx";
import HabitsPage from "./pages/user/HabitsPage.jsx";
import WaterPage from "./pages/user/WaterPage.jsx";
import CalendarPage from "./pages/user/CalendarPage.jsx";
import StatsPage from "./pages/user/StatsPage.jsx";
import ProfilePage from "./pages/user/ProfilePage.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import AdminQuotes from "./pages/admin/AdminQuotes.jsx";
import AdminStats from "./pages/admin/AdminStats.jsx";
import AdminAccounts from "./pages/admin/AdminAccounts.jsx";
import NotFound from "./pages/NotFound.jsx";
import Forbidden from "./pages/Forbidden.jsx";
import AppLayout from "./components/app/AppLayout.jsx";
import RoleRoute from "./routes/RoleRoute.jsx";

function ScrollToTop() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (!hash) {
            window.scrollTo({ top: 0, behavior: "auto" });
            return undefined;
        }

        const frameId = window.requestAnimationFrame(() => {
            document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        });

        return () => window.cancelAnimationFrame(frameId);
    }, [pathname, hash]);

    return null;
}

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <ScrollToTop />
                <Routes>
                    <Route element={<Layout />}>
                        <Route path="/" element={<Home />} />
                        <Route path="/how-it-works" element={<HowItWorks />} />
                        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
                        <Route path="/not-found" element={<NotFound />} />
                        <Route path="/forbidden" element={<Forbidden />} />
                    </Route>
                    <Route element={<RoleRoute role="user" />}>
                        <Route element={<AppLayout />}>
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/journal" element={<JournalPage />} />
                            <Route path="/habits" element={<HabitsPage />} />
                            <Route path="/water" element={<WaterPage />} />
                            <Route path="/calendar" element={<CalendarPage />} />
                            <Route path="/stats" element={<StatsPage />} />
                            <Route path="/profile" element={<ProfilePage />} />
                        </Route>
                    </Route>
                    <Route element={<RoleRoute role="admin" />}>
                        <Route element={<AppLayout />}>
                            <Route path="/admin" element={<AdminDashboard />} />
                            <Route path="/admin/quotes" element={<AdminQuotes />} />
                            <Route path="/admin/stats" element={<AdminStats />} />
                            <Route path="/admin/accounts" element={<AdminAccounts />} />
                        </Route>
                    </Route>
                    <Route element={<AuthLayout />}>
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                    </Route>
                    <Route path="*" element={<Navigate to="/not-found" replace />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}
