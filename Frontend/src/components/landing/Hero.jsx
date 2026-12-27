import { Link } from "react-router-dom";
import Container from "../layout/Container.jsx";
import Button from "../ui/Button.jsx";
import MoodPicker from "./MoodPicker.jsx";
import heroImage from "../../assets/hero.jpg";

export default function Hero() {
    return (
        <section id="top">
            <Container className="grid items-center gap-10 py-10 sm:py-16 lg:min-h-[calc(100vh-9rem)] lg:grid-cols-2 lg:gap-16">
                <div>
                    <p className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                        Your everyday wellbeing companion
                    </p>
                    <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
                        A calmer place for your mind, one day at a time
                    </h1>
                    <p className="mt-4 max-w-md text-sm leading-6 text-ink-soft">
                        Journal your mood, grow gentle habits, drink more water, and see how it all connects,
                        in one quiet and private place.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <Button as={Link} to="/register" className="min-w-32">
                            Sign up
                        </Button>
                        <Button as={Link} to="/login" variant="light" className="min-w-32">
                            Log in
                        </Button>
                    </div>
                    <div className="mt-7">
                        <MoodPicker />
                    </div>
                </div>

                <img
                    src={heroImage}
                    alt="A weekly tracker notebook with rows for water, mood and journal"
                    className="mx-auto aspect-[9/10] w-full max-w-md rounded-sm object-cover lg:mx-0 lg:justify-self-end"
                />
            </Container>
        </section>
    );
}
