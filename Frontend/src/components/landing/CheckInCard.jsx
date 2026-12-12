import Card from "../ui/Card.jsx";

const highlights = ["Walked 20 min", "Read a book"];

export default function CheckInCard() {
    return (
        <Card>
            <p className="text-xs text-ink-soft">Today</p>
            <h2 className="mt-1 text-base font-bold text-ink">Morning check-in</h2>
            <p className="mt-2 text-xs leading-5 text-ink-soft">
                “Slow start, but the walk by the river helped. Grateful for a quiet morning.”
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
                {highlights.map((item) => (
                    <li key={item} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                        {item}
                    </li>
                ))}
            </ul>
        </Card>
    );
}
