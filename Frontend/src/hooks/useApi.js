import { useCallback, useEffect, useState } from "react";

export function useApi(fetcher) {
    const [reloadCount, setReloadCount] = useState(0);
    const [result, setResult] = useState({ fetcher: null, data: null, error: "" });

    useEffect(() => {
        let active = true;
        fetcher()
            .then((data) => {
                if (active) setResult({ fetcher, data, error: "" });
            })
            .catch((error) => {
                if (active) setResult({ fetcher, data: null, error: error.message });
            });
        return () => {
            active = false;
        };
    }, [fetcher, reloadCount]);

    const reload = useCallback(() => setReloadCount((count) => count + 1), []);
    const current = result.fetcher === fetcher;

    return {
        data: current ? result.data : null,
        error: current ? result.error : "",
        loading: !current,
        reload,
    };
}
