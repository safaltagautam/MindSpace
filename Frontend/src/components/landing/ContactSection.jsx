import Container from "../layout/Container.jsx";
import Button from "../ui/Button.jsx";

const contactEmail = "hello@mindspace.example";

export default function ContactSection() {
    return (
        <section id="contact" className="scroll-mt-20 border-t border-line py-12 sm:py-16" aria-labelledby="contact-heading">
            <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                    <h2 id="contact-heading" className="text-2xl font-bold text-ink sm:text-3xl">
                        Get in touch
                    </h2>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-ink-soft">
                        Have a question or an idea for MindSpace? Send us a short note and we will get back to you.
                    </p>
                </div>
                <Button as="a" href={`mailto:${contactEmail}`} className="shrink-0">
                    {contactEmail}
                </Button>
            </Container>
        </section>
    );
}
