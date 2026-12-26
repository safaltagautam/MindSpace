import { useApi } from "../../hooks/useApi.js";
import { getPromptOfTheDay } from "../../api/prompts.js";

// Shows today's writing prompt added by the admin.
// Displays nothing while loading, if there is an error, or if no prompt is available.
export default function PromptCard() {
    const { data } = useApi(getPromptOfTheDay);
    const prompt = data?.prompt;

    if (!prompt) return null;

    return (
        <div className="rounded-2xl bg-brand-50 p-5 text-brand-900">
            <p className="text-xs font-semibold uppercase tracking-wide opacity-80">Today&apos;s prompt</p>
            <p className="mt-3 text-base font-medium leading-relaxed">{prompt.prompt_text}</p>
        </div>
    );
}
