import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/landing/Hero.jsx";
import FeaturesSection from "../components/landing/FeaturesSection.jsx";
import HowItWorksSteps from "../components/landing/HowItWorksSteps.jsx";
import ContactSection from "../components/landing/ContactSection.jsx";

export default function Home() {
    const location = useLocation();

    useEffect(() => {
        if (!location.hash) {
            window.scrollTo({ top: 0 });
            return;
        }
        const target = document.getElementById(location.hash.slice(1));
        if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }, [location.hash, location.key]);

    return (
        <>
            <Hero />
            <FeaturesSection />
            <HowItWorksSteps />
            <ContactSection />
        </>
    );
}
