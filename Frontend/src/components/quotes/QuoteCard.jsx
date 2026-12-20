export default function QuoteCard({ quote }) {
    return (
        <div className="rounded-2xl bg-quote p-5 text-quote-ink">
            <p className="text-xs font-semibold uppercase tracking-wide opacity-80">Quote of the day</p>
            {quote ? (
                <>
                    <p className="mt-3 text-base font-medium leading-relaxed">“{quote.quote_text}”</p>
                    {quote.author && <p className="mt-2 text-xs opacity-80">— {quote.author}</p>}
                </>
            ) : (
                <p className="mt-3 text-sm opacity-80">No quote has been shared yet. Check back soon.</p>
            )}
        </div>
    );
}
