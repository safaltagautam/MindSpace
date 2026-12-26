import { useState } from "react";
import { uploadUrl } from "../../utils/urls.js";

const sizes = {
    sm: "h-9 w-9 text-sm",
    md: "h-12 w-12 text-lg",
    lg: "h-28 w-28 text-4xl",
};

// Shows the profile picture of any person object ({ name, avatar_path }).
// If there is no picture, or the file fails to load, it shows their initials instead.
export default function Avatar({ user, size = "md", className = "" }) {
    // Remember which path failed so a broken file falls back to the initials once.
    const [failedPath, setFailedPath] = useState(null);

    const name = user?.name || "?";
    const showImage = user?.avatar_path && failedPath !== user.avatar_path;
    const initials = name
        .split(" ")
        .filter(Boolean)
        .map((word) => word[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

    if (showImage) {
        return (
            <img
                src={uploadUrl(user.avatar_path)}
                alt={`${name} profile picture`}
                loading="lazy"
                decoding="async"
                onError={() => setFailedPath(user.avatar_path)}
                className={`shrink-0 rounded-full object-cover ring-2 ring-brand-100 ${sizes[size]} ${className}`}
            />
        );
    }

    return (
        <div
            aria-label={`${name} profile picture`}
            className={`flex shrink-0 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-700 ${sizes[size]} ${className}`}
        >
            {initials || "?"}
        </div>
    );
}
