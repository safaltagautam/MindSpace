export default function WaterRing({ total, target }) {
    const radius = 80;
    const circumference = 2 * Math.PI * radius;
    const ratio = target > 0 ? Math.min(total / target, 1) : 0;

    return (
        <div className="relative mx-auto h-52 w-52" role="img" aria-label={`${total} of ${target} glasses`}>
            <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
                <circle cx="100" cy="100" r={radius} fill="none" strokeWidth="14" className="stroke-water-track" />
                <circle
                    cx="100"
                    cy="100"
                    r={radius}
                    fill="none"
                    strokeWidth="14"
                    strokeLinecap="round"
                    className="stroke-water transition-all duration-500"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference * (1 - ratio)}
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold">{total}/{target}</span>
                <span className="text-xs text-ink-soft">glasses today</span>
            </div>
        </div>
    );
}
