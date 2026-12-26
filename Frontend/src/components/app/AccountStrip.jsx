import Avatar from "../ui/Avatar.jsx";
import Card from "../ui/Card.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { formatDateTime } from "../../utils/dates.js";

export default function AccountStrip() {
    const { user } = useAuth();

    const items = [
        { label: "Name", value: user?.name || "—" },
        { label: "Role", value: user?.role || "—", capitalize: true },
        { label: "Account created", value: formatDateTime(user?.created_at) },
    ];

    return (
        <Card className="grid items-center gap-4 sm:grid-cols-[auto_repeat(3,1fr)]">
            <Avatar user={user} size="md" />
            {items.map((item) => (
                <div key={item.label}>
                    <p className="text-xs font-medium text-ink-soft">{item.label}</p>
                    <p className={`mt-1 break-words text-sm font-semibold text-ink ${item.capitalize ? "capitalize" : ""}`}>
                        {item.value}
                    </p>
                </div>
            ))}
        </Card>
    );
}
