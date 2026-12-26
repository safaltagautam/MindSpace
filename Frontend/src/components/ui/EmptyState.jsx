// Friendly picture + message for lists that have nothing in them yet.
//  - image: imported svg/png address, title and text: what to say
export default function EmptyState({ image, title, text }) {
    return (
        <div className="flex flex-col items-center gap-3 py-8 text-center">
            {image && <img src={image} alt="" aria-hidden="true" className="h-32 w-auto" />}
            <p className="text-sm font-semibold text-ink">{title}</p>
            {text && <p className="max-w-xs text-xs text-ink-soft">{text}</p>}
        </div>
    );
}
