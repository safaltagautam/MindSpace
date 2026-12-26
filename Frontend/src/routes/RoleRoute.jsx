import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";

export default function RoleRoute({ role }) {
    const { user, isLoading } = useAuth();
    const location = useLocation();

    if (isLoading) {
        return (
            <div className="flex min-h-[50vh] items-center justify-center text-sm text-ink-soft">
                Checking your session...
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace state={{ from: location }} />;
    }

    if (user.role !== role) {
        return <Navigate to="/forbidden" replace />;
    }

    //  a profile picture is mandatory for users. Like in the class project it is
    // uploaded from the Profile page, so until a user has one every other page redirects there.
    if (user.role === "user" && !user.avatar_path && location.pathname !== "/profile") {
        return <Navigate to="/profile" replace />;
    }

    return <Outlet />;
}
