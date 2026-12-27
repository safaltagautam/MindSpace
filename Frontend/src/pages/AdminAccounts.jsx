import { useCallback, useState } from "react";
import PageHeader from "../components/app/PageHeader.jsx";
import Alert from "../components/ui/Alert.jsx";
import Avatar from "../components/ui/Avatar.jsx";
import Button from "../components/ui/Button.jsx";
import Card from "../components/ui/Card.jsx";
import ConfirmDialog from "../components/ui/ConfirmDialog.jsx";
import Input from "../components/ui/Input.jsx";
import LoadingState from "../components/ui/LoadingState.jsx";
import { useApi } from "../hooks/useApi.js";
import { deleteUser, listUsers, setUserStatus } from "../api/admin.js";
import { formatDate } from "../utils/dates.js";

export default function AdminAccounts() {
    const [search, setSearch] = useState("");
    const load = useCallback(() => listUsers(search.trim()), [search]);
    const { data: users, loading, error, reload } = useApi(load);
    const [toDelete, setToDelete] = useState(null);
    const [busy, setBusy] = useState(false);
    const [actionError, setActionError] = useState("");

    async function handleStatus(person) {
        setActionError("");
        try {
            await setUserStatus(person.id, person.status === "active" ? "reported" : "active");
            reload();
        } catch (failure) {
            setActionError(failure.message);
        }
    }

    async function handleDelete() {
        setBusy(true);
        setActionError("");
        try {
            await deleteUser(toDelete.id);
            reload();
        } catch (failure) {
            setActionError(failure.message);
        } finally {
            setBusy(false);
            setToDelete(null);
        }
    }

    return (
        <div>
            <PageHeader title="Manage Accounts" subtitle="Remove accounts that break the community guidelines." />

            <Card className="space-y-4">
                <Input
                    id="account-search"
                    type="search"
                    aria-label="Search accounts"
                    placeholder="Search by name or email"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />
                <Alert>{actionError}</Alert>
                <LoadingState loading={loading} error={error}>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[36rem] text-left text-sm">
                            <thead>
                                <tr className="text-xs text-ink-soft">
                                    <th className="pb-2 font-medium">Name</th>
                                    <th className="pb-2 font-medium">Email</th>
                                    <th className="pb-2 font-medium">Joined</th>
                                    <th className="pb-2 font-medium">Status</th>
                                    <th />
                                </tr>
                            </thead>
                            <tbody>
                                {users?.length === 0 && (
                                    <tr><td colSpan={5} className="py-4 text-ink-soft">No accounts found.</td></tr>
                                )}
                                {users?.map((person) => (
                                    <tr key={person.id} className="border-t border-line">
                                        <td className="py-3 font-semibold">
                                            <div className="flex items-center gap-3">
                                                <Avatar user={person} size="sm" />
                                                {person.name}
                                            </div>
                                        </td>
                                        <td className="py-3 text-ink-soft">{person.email}</td>
                                        <td className="py-3 text-ink-soft">{formatDate(person.created_at)}</td>
                                        <td className="py-3">
                                            <button
                                                type="button"
                                                onClick={() => handleStatus(person)}
                                                title="Click to change status"
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${person.status === "active" ? "bg-brand-50 text-brand-700" : "bg-danger/20 text-danger"}`}
                                            >
                                                {person.status === "active" ? "Active" : "Reported"}
                                            </button>
                                        </td>
                                        <td className="py-3 text-right">
                                            <Button variant="danger" className="min-h-8 px-4 text-xs" onClick={() => setToDelete(person)}>
                                                Delete
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </LoadingState>
            </Card>

            {toDelete && (
                <ConfirmDialog
                    title="Delete this account?"
                    message="This permanently removes the account and all of its data. This cannot be undone."
                    confirmLabel="Delete account"
                    busy={busy}
                    onConfirm={handleDelete}
                    onCancel={() => setToDelete(null)}
                >
                    <p className="mt-3 rounded-xl bg-field px-3 py-2 text-xs text-ink-soft">
                        {toDelete.name} · {toDelete.email}
                    </p>
                </ConfirmDialog>
            )}
        </div>
    );
}
