import Container from "../layout/Container.jsx";

const steps = [
    {
        title: "Pick a mood color",
        text: "Start by tapping the tone that matches how you feel right now, even before you find the words.",
    },
    {
        title: "Write a few quiet lines",
        text: "Jot down a morning thought, a short walk, or a quick note in your private, encrypted space.",
    },
    {
        title: "See how it connects",
        text: "Look back over your week to notice how rest, gentle habits, and mood shape your days.",
    },
];

export default function HowItWorksSteps() {
    return (
        <section id="how-it-works" className="scroll-mt-20 border-t border-line py-12 sm:py-16" aria-labelledby="steps-heading">
            <Container>
                <h2 id="steps-heading" className="text-2xl font-bold text-ink sm:text-3xl">
                    How MindSpace works
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-ink-soft">
                    Three quiet steps to check in with yourself each day, without clutter or pressure.
                </p>
                <ol className="mt-8 grid gap-8 md:grid-cols-3">
                    {steps.map((step, index) => (
                        <li key={step.title} className="border-t border-brand-600 pt-4">
                            <p className="text-xs text-ink-soft">Step {index + 1}</p>
                            <h3 className="mt-2 text-base font-semibold text-ink">{step.title}</h3>
                            <p className="mt-2 text-sm leading-6 text-ink-soft">{step.text}</p>
                        </li>
                    ))}
                </ol>
            </Container>
        </section>
    );
}
