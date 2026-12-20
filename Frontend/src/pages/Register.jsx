import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthCard from "../components/auth/AuthCard.jsx";
import RoleToggle from "../components/auth/RoleToggle.jsx";
import Input from "../components/ui/Input.jsx";
import PasswordInput from "../components/ui/PasswordInput.jsx";
import Button from "../components/ui/Button.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { validateRegister } from "../utils/validators.js";

export default function Register() {
    const [form, setForm] = useState({
        role: "user",
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        adminCode: "",
        agree: false,
    });
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    function handleChange(event) {
        const { name, value, type, checked } = event.target;
        setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
        setErrors((current) => ({ ...current, [name]: undefined }));
        setServerError("");
    }

    async function handleSubmit(event) {
        event.preventDefault();
        const nextErrors = validateRegister(form);
        setErrors(nextErrors);
        setServerError("");

        if (Object.keys(nextErrors).length > 0) return;

        const details = {
            name: form.name.trim(),
            email: form.email.trim(),
            password: form.password,
            confirmPassword: form.confirmPassword,
            role: form.role,
        };
        if (form.role === "admin") {
            details.adminCode = form.adminCode.trim();
        }

        setSubmitting(true);
        try {
            await register(details);
            navigate("/login", {
                replace: true,
                state: { message: "Your account was created successfully. Please log in." },
            });
        } catch (error) {
            setServerError(error.message || "Unable to create your account. Please try again.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <AuthCard
            subtitle={form.role === "admin" ? "Create an admin account" : "Create your account"}
            footer={(
                <>
                    <p>
                        Already have an account?{" "}
                        <Link to="/login" className="font-semibold text-brand-700 hover:underline">
                            Log in
                        </Link>
                    </p>
                    <p>
                        <Link to="/" className="hover:text-brand-700 hover:underline">Back to home</Link>
                    </p>
                </>
            )}
        >
            {serverError && (
                <div className="mb-3 rounded-2xl bg-red-50 p-3 text-xs text-red-800" role="alert">
                    {serverError}
                </div>
            )}
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3.5">
                <RoleToggle value={form.role} onChange={handleChange} />
                <Input
                    id="name"
                    name="name"
                    label="Name"
                    placeholder="Aisha"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    error={errors.name}
                />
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
                    placeholder="At least 8 characters"
                    autoComplete="new-password"
                    value={form.password}
                    onChange={handleChange}
                    error={errors.password}
                />
                <PasswordInput
                    id="confirmPassword"
                    name="confirmPassword"
                    label="Confirm password"
                    placeholder="Repeat password"
                    autoComplete="new-password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    error={errors.confirmPassword}
                />
                {form.role === "admin" && (
                    <PasswordInput
                        id="adminCode"
                        name="adminCode"
                        label="Admin code"
                        placeholder="Code from the project owner"
                        autoComplete="off"
                        value={form.adminCode}
                        onChange={handleChange}
                        error={errors.adminCode}
                    />
                )}
                <div>
                    <div className="flex items-start gap-2">
                        <input
                            id="agree"
                            name="agree"
                            type="checkbox"
                            checked={form.agree}
                            onChange={handleChange}
                            aria-invalid={errors.agree ? "true" : undefined}
                            aria-describedby={errors.agree ? "agree-error" : undefined}
                            className="mt-0.5 size-4 shrink-0 accent-brand-700"
                        />
                        <label htmlFor="agree" className="text-xs leading-5 text-ink-soft">
                            I agree to the{" "}
                            <Link to="/terms-and-conditions" className="font-semibold text-brand-700 hover:underline">
                                Terms &amp; Conditions
                            </Link>
                        </label>
                    </div>
                    {errors.agree && (
                        <p id="agree-error" className="mt-1 text-xs text-red-700" role="alert">
                            {errors.agree}
                        </p>
                    )}
                </div>
                <Button type="submit" className="mt-1 w-full" disabled={submitting}>
                    {submitting ? "Creating account…" : "Sign up"}
                </Button>
            </form>
        </AuthCard>
    );
}
