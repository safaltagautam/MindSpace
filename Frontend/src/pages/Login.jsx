import { useState } from "react";
import { Link } from "react-router-dom";

import AuthCard from "../components/auth/AuthCard.jsx";
import RoleToggle from "../components/auth/RoleToggle.jsx";
import Input from "../components/ui/Input.jsx";
import PasswordInput from "../components/ui/PasswordInput.jsx";
import Button from "../components/ui/Button.jsx";
import { validateLogin } from "../utils/validators.js";

export default function Login() {
    const [form, setForm] = useState({ role: "user", email: "", password: "" });
    const [errors, setErrors] = useState({});
    const [notice, setNotice] = useState("");

    function handleChange(event) {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
        setErrors((current) => ({ ...current, [name]: undefined }));
        setNotice("");
    }

    function handleSubmit(event) {
        event.preventDefault();
        const nextErrors = validateLogin(form);
        setErrors(nextErrors);
        setNotice("");

        if (Object.keys(nextErrors).length > 0) return;

        
        setNotice("Your details look good. Connecting this form to the backend is part of Sprint 3.");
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
            {notice && (
                <div className="mb-3 rounded-2xl bg-brand-50 p-3 text-xs text-brand-900" role="status">
                    {notice}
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
                <Button type="submit" className="mt-1 w-full">
                    Log in
                </Button>
            </form>
        </AuthCard>
    );
}
