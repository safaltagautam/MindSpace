import { useState } from "react";
import { Link } from "react-router-dom";
import { saveQuote } from "../../api/savedQuotes.js";

// Card for the quote of the day.
//   shows a "Save quote" button (users only, admins just read it)
export default function QuoteCard({ quote, canSave = false }) {
    const [status, setStatus] = useState({ id: null, text: "" });
    const [busy, setBusy] = useState(false);

    // The message belongs to one quote id, so it disappears when tomorrow's quote loads.
    const message = status.id === quote?.id ? status.text : "";

    async function handleSave() {
        setBusy(true);
        try {
            await saveQuote(quote.id);
            setStatus({ id: quote.id, text: "Saved to your list." });
        } catch (error) {
            // 409 means this quote is already in the user's saved list.
            setStatus({
                id: quote.id,
                text: error.status === 409 ? "Already in your saved list." : error.message,
            });
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="rounded-2xl bg-quote p-5 text-quote-ink">
            <p className="text-xs font-semibold uppercase tracking-wide opacity-80">Quote of the day</p>
            {quote ? (
                <>
                    <p className="mt-3 text-base font-medium leading-relaxed">“{quote.quote_text}”</p>
                    {quote.author && <p className="mt-2 text-xs opacity-80">— {quote.author}</p>}
                    {canSave && (
                        <div className="mt-4 flex flex-wrap items-center gap-3">
                            <button
                                type="button"
                                onClick={handleSave}
                                disabled={busy}
                                className="rounded-full bg-quote-ink/15 px-4 py-1.5 text-xs font-semibold hover:bg-quote-ink/25 disabled:opacity-60"
                            >
                                Save quote
                            </button>
                            {message && (
                                <span className="text-xs" role="status">
                                    {message}{" "}
                                    <Link to="/saved-quotes" className="font-semibold underline">View list</Link>
                                </span>
                            )}
                        </div>
                    )}
                </>
            ) : (
                <p className="mt-3 text-sm opacity-80">No quote has been shared yet. Check back soon.</p>
            )}
        </div>
    );
}
