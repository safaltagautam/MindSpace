import Card from "../ui/Card.jsx";

const total = 6;
const drunk = 4;
const radius = 24;
const circumference = 2 * Math.PI * radius;

export default function WaterCard() {
    return (
        <Card className="flex items-center gap-4">
            <div className="relative h-16 w-16 shrink-0">
                <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90" role="img" aria-label={`${drunk} of ${total} glasses`}>
                    <circle cx="32" cy="32" r={radius} fill="none" strokeWidth="5" className="stroke-water-track" />
                    <circle
                        cx="32"
                        cy="32"
                        r={radius}
                        fill="none"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={circumference * (1 - drunk / total)}
                        className="stroke-water"
                    />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-ink">
                    {drunk}/{total}
                </span>
            </div>
            <div>
                <h2 className="text-base font-bold text-ink">Water</h2>
                <p className="mt-1 text-xs text-ink-soft">
                    {drunk} of {total} glasses. Nice and steady.
                </p>
            </div>
        </Card>
    );
}
