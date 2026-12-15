import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import AuthCard from "../components/auth/AuthCard.jsx";
import RoleToggle from "../components/auth/RoleToggle.jsx";
import Input from "../components/ui/Input.jsx";
import PasswordInput from "../components/ui/PasswordInput.jsx";
import Button from "../components/ui/Button.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { validateLogin } from "../utils/validators.js";

export default function Login() {
    const [form, setForm] = useState({ role: "user", email: "", password: "" });
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const registrationMessage = location.state?.message;

    function handleChange(event) {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
        setErrors((current) => ({ ...current, [name]: undefined }));
        setServerError("");
    }

    async function handleSubmit(event) {
        event.preventDefault();
        const nextErrors = validateLogin(form);
        setErrors(nextErrors);
        setServerError("");

        if (Object.keys(nextErrors).length > 0) return;

        setSubmitting(true);
        try {
            const response = await login({
                email: form.email.trim(),
                password: form.password,
                role: form.role,
            });
            const isAdmin = response.user?.role === "admin";
            const home = isAdmin ? "/admin" : "/dashboard";
            const from = location.state?.from?.pathname;
            const allowed = from && from.startsWith("/admin") === isAdmin && from !== "/login";
            navigate(allowed ? from : home, { replace: true });
        } catch (error) {
            setServerError(error.message || "Unable to log in. Please try again.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <AuthCard
            subtitle="Welcome back"
            footer={(
                <>
                    <p>
                        New here?{" "}
                        <Link to="/register" className="font-semibold text-brand-700 hover:underline">
                            Sign up
                        </Link>
                    </p>
                    <p>
                        <Link to="/" className="hover:text-brand-700 hover:underline">Back to home</Link>
                    </p>
                </>
            )}
        >
            {registrationMessage && (
                <div className="mb-3 rounded-2xl bg-brand-50 p-3 text-xs text-brand-900" role="status">
                    {registrationMessage}
                </div>
            )}
            {serverError && (
                <div className="mb-3 rounded-2xl bg-red-50 p-3 text-xs text-red-800" role="alert">
                    {serverError}
                </div>
            )}
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3.5">
                <RoleToggle value={form.role} onChange={handleChange} />
                <Input
                    id="email"
                    name="email"
                    type="email"
                    label="Email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    error={errors.email}
                />
                <PasswordInput
                    id="password"
                    name="password"
                    label="Password"
                    placeholder="Your password"
                    autoComplete="current-password"
                    value={form.password}
                    onChange={handleChange}
                    error={errors.password}
                />
                <Button type="submit" className="mt-1 w-full" disabled={submitting}>
                    {submitting ? "Logging in…" : "Log in"}
                </Button>
            </form>
        </AuthCard>
    );
}
