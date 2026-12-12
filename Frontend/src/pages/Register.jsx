import { useState } from "react";
import { Link } from "react-router-dom";

import AuthCard from "../components/auth/AuthCard.jsx";
import RoleToggle from "../components/auth/RoleToggle.jsx";
import Input from "../components/ui/Input.jsx";
import PasswordInput from "../components/ui/PasswordInput.jsx";
import Checkbox from "../components/ui/Checkbox.jsx";
import Button from "../components/ui/Button.jsx";
import { validateRegister } from "../utils/validators.js";

export default function Register() {
    const [form, setForm] = useState({
        role: "user",
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        adminCode: "",
        acceptedTerms: false,
    });
    const [errors, setErrors] = useState({});
    const [notice, setNotice] = useState("");

    function handleChange(event) {
        const { name, value, type, checked } = event.target;
        setForm((current) => ({
            ...current,
            [name]: type === "checkbox" ? checked : value,
        }));
        setErrors((current) => ({ ...current, [name]: undefined }));
        setNotice("");
    }

    function handleSubmit(event) {
        event.preventDefault();
        const nextErrors = validateRegister(form);
        setErrors(nextErrors);
        setNotice("");

        if (Object.keys(nextErrors).length > 0) return;

        // Sprint 3 sends these details to the backend (POST /api/auth/register)
        setNotice("Your details look good. Connecting this form to the backend is part of Sprint 3.");
    }

    return (
        <AuthCard
            subtitle="Create your account"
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
            {notice && (
                <div className="mb-3 rounded-2xl bg-brand-50 p-3 text-xs text-brand-900" role="status">
                    {notice}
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
                <Checkbox
                    id="acceptedTerms"
                    name="acceptedTerms"
                    checked={form.acceptedTerms}
                    onChange={handleChange}
                    error={errors.acceptedTerms}
                >
                    I agree to the{" "}
                    <Link
                        to="/terms-and-conditions"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-brand-700 hover:underline"
                    >
                        Terms and Conditions
                    </Link>
                </Checkbox>
                <Button type="submit" className="mt-1 w-full">
                    Sign up
                </Button>
            </form>
        </AuthCard>
    );
}