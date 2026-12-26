import { lazy, Suspense, useEffect } from "react";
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
import NotFound from "./pages/NotFound.jsx";
import Forbidden from "./pages/Forbidden.jsx";
import AppLayout from "./components/app/AppLayout.jsx";
import RoleRoute from "./routes/RoleRoute.jsx";

// Lazy loading: the code of each logged-in page is downloaded only when the page
// is opened, so the first visit (landing, login, register) loads faster.
const Dashboard = lazy(() => import("./pages/Dashboard.jsx"));
const JournalPage = lazy(() => import("./pages/JournalPage.jsx"));
const HabitsPage = lazy(() => import("./pages/HabitsPage.jsx"));
const WaterPage = lazy(() => import("./pages/WaterPage.jsx"));
const CalendarPage = lazy(() => import("./pages/CalendarPage.jsx"));
const StatsPage = lazy(() => import("./pages/StatsPage.jsx"));
const SavedQuotes = lazy(() => import("./pages/SavedQuotes.jsx"));
const ProfilePage = lazy(() => import("./pages/ProfilePage.jsx"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard.jsx"));
const AdminQuotes = lazy(() => import("./pages/AdminQuotes.jsx"));
const AdminPrompts = lazy(() => import("./pages/AdminPrompts.jsx"));
const AdminStats = lazy(() => import("./pages/AdminStats.jsx"));
const AdminAccounts = lazy(() => import("./pages/AdminAccounts.jsx"));
const AdminProfile = lazy(() => import("./pages/AdminProfile.jsx"));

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
                {/* Shown while a lazy page is still being downloaded. */}
                <Suspense fallback={<p className="p-10 text-center text-sm text-ink-soft">Loading page...</p>}>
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
                            <Route path="/saved-quotes" element={<SavedQuotes />} />
                            <Route path="/profile" element={<ProfilePage />} />
                        </Route>
                    </Route>
                    <Route element={<RoleRoute role="admin" />}>
                        <Route element={<AppLayout />}>
                            <Route path="/admin" element={<AdminDashboard />} />
                            <Route path="/admin/quotes" element={<AdminQuotes />} />
                            <Route path="/admin/prompts" element={<AdminPrompts />} />
                            <Route path="/admin/stats" element={<AdminStats />} />
                            <Route path="/admin/accounts" element={<AdminAccounts />} />
                            <Route path="/admin/profile" element={<AdminProfile />} />
                        </Route>
                    </Route>
                    <Route element={<AuthLayout />}>
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                    </Route>
                    <Route path="*" element={<Navigate to="/not-found" replace />} />
                </Routes>
                </Suspense>
            </AuthProvider>
        </BrowserRouter>
    );
}
