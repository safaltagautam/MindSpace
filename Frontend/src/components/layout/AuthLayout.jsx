import { Outlet } from "react-router-dom";
import authJournal from "../../assets/auth-journal.jpg";

// Login and register page layout.
// Shows an image on the left on large screens and only the form on phones.
export default function AuthLayout() {
    return (
        <div className="flex min-h-screen bg-auth-bg text-ink">
            {/* Stays one screen tall, so the longer register form doesn't stretch the photo */}
            <aside className="sticky top-0 hidden h-screen flex-1 overflow-hidden lg:block">
                <img
                    src={authJournal}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover"
                />
                {/* Dark fade so the text is easy to read */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="relative flex h-full flex-col justify-end p-12 xl:p-16">
                    <p className="max-w-md text-3xl font-bold leading-snug tracking-tight text-[#fdf8f1] xl:text-4xl">
                        Small steps, taken daily, still count.
                    </p>
                    <p className="mt-3 max-w-md text-sm text-[#dce6dd]">
                        Your journal, habits and water in one quiet place.
                    </p>
                </div>
            </aside>
            <main className="flex w-full items-center justify-center px-4 py-10 lg:w-[32rem] lg:shrink-0 xl:w-[38rem] 2xl:w-[44rem]">
                <div className="w-full">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}