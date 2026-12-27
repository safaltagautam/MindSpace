import { useEffect, useState } from "react";

// Returns the value after it stops changing for the given time.
// Used in search to avoid calling the API after every keystroke.
export function useDebounce(value, delay = 400) {
    const [debounced, setDebounced] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => setDebounced(value), delay);
        // If the value changes again before the delay ends, cancel the old timer.
        return () => clearTimeout(timer);
    }, [value, delay]);

    return debounced;
}
