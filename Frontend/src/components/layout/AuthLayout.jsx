import { Outlet } from "react-router-dom";


export default function AuthLayout() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-auth-bg px-4 py-10 text-ink">
            <main className="w-full">
                <Outlet />
            </main>
        </div>
    );
}
