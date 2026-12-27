import Container from "../layout/Container.jsx";
import Card from "../ui/Card.jsx";

const features = [
    {
        title: "Daily journal",
        text: "Write a few lines about your day, pick a mood color and keep your goals in one place.",
        color: "bg-mood-1",
    },
    {
        title: "Habit tracker",
        text: "Build gentle habits and tick them off each day without any pressure.",
        color: "bg-mood-2",
    },
    {
        title: "Water tracker",
        text: "Log your glasses of water and watch the ring fill up through the day.",
        color: "bg-water",
    },
    {
        title: "Mood calendar",
        text: "See your month in colors to notice how your moods change over time.",
        color: "bg-mood-3",
    },
    {
        title: "Weekly statistics",
        text: "A simple weekly look at your mood, habits and water so you can see the pattern.",
        color: "bg-mood-4",
    },
    {
        title: "Profile and settings",
        text: "Change your name, choose a day or night look and manage your own account.",
        color: "bg-mood-5",
    },
];

export default function FeaturesSection() {
    return (
        <section id="features" className="scroll-mt-20 border-t border-line py-12 sm:py-16" aria-labelledby="features-heading">
            <Container>
                <h2 id="features-heading" className="text-2xl font-bold text-ink sm:text-3xl">
                    Everything you need, nothing you don't
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-ink-soft">
                    Six small tools that work together to help you look after your day.
                </p>
                <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature) => (
                        <li key={feature.title}>
                            <Card className="h-full">
                                <span className={`block h-3 w-3 rounded-full ${feature.color}`} aria-hidden="true" />
                                <h3 className="mt-3 text-base font-semibold text-ink">{feature.title}</h3>
                                <p className="mt-2 text-sm leading-6 text-ink-soft">{feature.text}</p>
                            </Card>
                        </li>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
