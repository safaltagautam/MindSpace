import { Link } from "react-router-dom";
import Container from "../components/layout/Container.jsx";
import Button from "../components/ui/Button.jsx";

const steps = [
    {
        number: "01",
        title: "Create your private account",
        text: "Sign up in seconds with private access that keeps your journal entries yours.",
    },
    {
        number: "02",
        title: "Log mood, habits & water",
        text: "Write a quick gratitude note, check off daily habits, and track glasses of water.",
    },
    {
        number: "03",
        title: "Spot weekly mood patterns",
        text: "Review your mood calendar and weekly stats to see how routines lift your day.",
    },
];

export default function HowItWorks() {
    return (
        <section id="how-it-works">
            <Container className="grid items-center gap-10 py-10 sm:py-16 lg:min-h-[calc(100vh-9rem)] lg:grid-cols-2 lg:gap-16">
                <div>
                    <p className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                        How MindSpace works
                    </p>
                    <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
                        Daily wellbeing, made calm and clear.
                    </h1>
                    <p className="mt-4 max-w-md text-sm leading-6 text-ink-soft">
                        MindSpace brings your daily journal, habit tracker, water intake, and mood calendar
                        together in one private space. Follow a simple routine to stay consistent and notice
                        how your habits shape how you feel.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <Button as={Link} to="/register" className="min-w-32">
                            Explore features
                        </Button>
                        <Button as={Link} to="/" variant="light" className="min-w-32">
                            Back to home
                        </Button>
                    </div>
                </div>

                <div className="mx-auto w-full max-w-md rounded-3xl border border-brand-100 bg-card p-5 shadow-sm sm:p-6 lg:mx-0 lg:max-w-sm lg:justify-self-end">
                    <div className="flex items-start justify-between gap-3">
                        <div>
                            <p className="text-xs text-ink-soft">Your workflow</p>
                            <h2 className="mt-1 text-xl font-bold text-ink">A simple process</h2>
                        </div>
                        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                            MindSpace
                        </span>
                    </div>

                    <ol className="mt-4 flex flex-col gap-3">
                        {steps.map((step, index) => (
                            <li
                                key={step.number}
                                className="flex items-center gap-3 rounded-2xl bg-brand-50/60 p-3.5"
                            >
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-100 font-mono text-[11px] font-semibold text-brand-900">
                                    {step.number}
                                </span>
                                <div className="min-w-0 flex-1">
                                    <h3 className="text-sm font-semibold text-ink">{step.title}</h3>
                                    <p className="mt-0.5 text-xs leading-5 text-ink-soft">{step.text}</p>
                                </div>
                                {index === steps.length - 1 && (
                                    <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-brand-700" />
                                )}
                            </li>
                        ))}
                    </ol>

                    <p className="mt-4 text-xs text-ink-soft">
                        A clear path from daily check-ins to calmer, healthier routines.
                    </p>
                </div>
            </Container>
        </section>
    );
}
