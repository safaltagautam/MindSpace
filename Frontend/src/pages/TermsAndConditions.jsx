import { Link } from "react-router-dom";
import Container from "../components/layout/Container.jsx";

const sections = [
    {
        title: "1. About MindSpace",
        body: "MindSpace is a student web development project for educational purposes. It lets you keep a daily journal with your mood, track habits, goals and water, and see simple patterns in how you feel. It is provided free of charge while it is being developed.",
    },
    {
        title: "2. Your account",
        body: "You must give accurate details when you create an account. Keep your password private and do not use another person's account. You are responsible for what happens under your account. Admin accounts can only be created with the admin code and are meant for managing the service.",
    },
    {
        title: "3. Acceptable use",
        body: "Use MindSpace only for its intended purpose. Do not try to access another person's account or records, interfere with the application, or upload harmful content. Accounts that break these rules may be removed.",
    },
    {
        title: "4. Your information and privacy",
        body: "MindSpace stores your name, email address, role, appearance settings and the entries you create, such as journal notes, habits, goals and water logs. Passwords are stored as hashes, not as plain text, and each record is linked to your account so that other users cannot see it. Administrators are meant to see only account details and combined, anonymous statistics, not your private entries. Journal text is not encrypted in the database, so avoid writing anything you would not want stored.",
    },
    {
        title: "5. Not medical advice",
        body: "MindSpace is a self-tracking tool. It does not provide medical, psychological or professional advice and cannot diagnose or treat any condition. If you are struggling or in danger, please contact a qualified professional or your local emergency services.",
    },
    {
        title: "6. Deleting your account",
        body: "You can delete your own account at any time. Deleting it permanently removes your account and all of the data linked to it, and this cannot be undone.",
    },
    {
        title: "7. Availability and changes",
        body: "MindSpace is a project under development and may change, be interrupted or become unavailable. These terms may also be updated as the project grows. Continuing to use MindSpace after an update means you accept the revised terms.",
    },
];

export default function TermsAndConditions() {
    return (
        <section className="py-10 sm:py-14">
            <Container className="max-w-3xl">
                <div className="rounded-3xl bg-card p-6 ring-1 ring-black/5 sm:p-10">
                    <p className="text-sm font-bold text-brand-600">MindSpace</p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                        Terms and Conditions
                    </h1>
                    <p className="mt-3 text-xs text-ink-soft">Last updated: December 11, 2026</p>
                    <p className="mt-6 text-sm leading-7 text-ink-soft">
                        Please read these terms before creating or using a MindSpace account. By signing up,
                        you confirm that you understand and agree to follow them.
                    </p>
                    <div className="mt-8 space-y-7">
                        {sections.map((section) => (
                            <section key={section.title}>
                                <h2 className="text-base font-semibold text-ink">{section.title}</h2>
                                <p className="mt-2 text-sm leading-7 text-ink-soft">{section.body}</p>
                            </section>
                        ))}
                    </div>
                    <div className="mt-10 border-t border-black/10 pt-6 text-sm">
                        <Link to="/register" className="font-semibold text-brand-700 hover:underline">
                            Back to sign up
                        </Link>
                    </div>
                </div>
            </Container>
        </section>
    );
}
