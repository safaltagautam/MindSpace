import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../components/app/PageHeader.jsx";
import Alert from "../components/ui/Alert.jsx";
import Button from "../components/ui/Button.jsx";
import Card from "../components/ui/Card.jsx";
import ChoiceGroup from "../components/ui/ChoiceGroup.jsx";
import ConfirmDialog from "../components/ui/ConfirmDialog.jsx";
import Input from "../components/ui/Input.jsx";
import LoadingState from "../components/ui/LoadingState.jsx";
import PasswordInput from "../components/ui/PasswordInput.jsx";
import Toggle from "../components/ui/Toggle.jsx";
import AvatarUploader from "../components/profile/AvatarUploader.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { useApi } from "../hooks/useApi.js";
import { deleteAccount, updateProfile } from "../api/auth.js";
import { getSummary } from "../api/stats.js";
import { AMBIENCE_OPTIONS, THEME_OPTIONS } from "../utils/constants.js";
import { formatDateTime } from "../utils/dates.js";
import { validateProfile } from "../utils/validators.js";

export default function ProfilePage() {
    const { user, refreshUser, logout } = useAuth();
    const navigate = useNavigate();
    const summary = useApi(getSummary);

    const [form, setForm] = useState({
        name: user.name,
        theme_mode: user.theme_mode,
        ambience: user.ambience,
        daily_water_target: String(user.daily_water_target),
    });
    const [reminders, setReminders] = useState({ journal: true, water: true, habits: false, weekly: true });
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState({ type: "success", text: "" });
    const [saving, setSaving] = useState(false);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [password, setPassword] = useState("");
    const [deleteError, setDeleteError] = useState("");
    const [deleting, setDeleting] = useState(false);

    function setField(name, value) {
        setForm((current) => ({ ...current, [name]: value }));
        setErrors((current) => ({ ...current, [name]: undefined }));
        setMessage({ type: "success", text: "" });
    }

    async function handleSave(event) {
        event.preventDefault();
        const nextErrors = validateProfile(form);
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;

        setSaving(true);
        try {
            await updateProfile({
                name: form.name.trim(),
                theme_mode: form.theme_mode,
                ambience: form.ambience,
                daily_water_target: Number(form.daily_water_target),
            });
            await refreshUser();
            setMessage({ type: "success", text: "Your changes were saved." });
        } catch (error) {
            setMessage({ type: "error", text: error.message });
        } finally {
            setSaving(false);
        }
    }

    async function handleSignOut() {
        navigate("/", { replace: true });
        await logout();
    }

    async function handleDelete() {
        if (!password) {
            setDeleteError("Enter your password to confirm");
            return;
        }
        setDeleting(true);
        setDeleteError("");
        try {
            await deleteAccount(password);
            navigate("/", { replace: true });
            await logout();
        } catch (error) {
            setDeleteError(error.message);
            setDeleting(false);
        }
    }

    const stats = summary.data;

    return (
        <div>
            <PageHeader title="Profile & Settings" subtitle="Your account, your look and your reminders." />

            <div className="grid gap-6 lg:grid-cols-3">
                <form onSubmit={handleSave} noValidate className="space-y-6 lg:col-span-2">
                    <Card className="space-y-4">
                        <h2 className="text-base font-bold">Account</h2>
                        <Input
                            id="profile-name"
                            label="Name"
                            value={form.name}
                            onChange={(event) => setField("name", event.target.value)}
                            error={errors.name}
                        />
                        <Input id="profile-email" label="Email" value={user.email} readOnly disabled />
                        <Input
                            id="profile-water"
                            label="Daily water goal (glasses)"
                            type="number"
                            min="1"
                            max="30"
                            value={form.daily_water_target}
                            onChange={(event) => setField("daily_water_target", event.target.value)}
                            error={errors.daily_water_target}
                        />
                        <p className="text-xs text-ink-soft">Member since {formatDateTime(user.created_at)}</p>
                    </Card>

                    <Card className="space-y-5">
                        <h2 className="text-base font-bold">Appearance</h2>
                        <ChoiceGroup
                            legend="Mode"
                            name="theme_mode"
                            options={THEME_OPTIONS}
                            value={form.theme_mode}
                            onChange={(value) => setField("theme_mode", value)}
                        />
                        <ChoiceGroup
                            legend="Ambience"
                            name="ambience"
                            options={AMBIENCE_OPTIONS}
                            value={form.ambience}
                            onChange={(value) => setField("ambience", value)}
                        />
                    </Card>

                    <Card>
                        <h2 className="text-base font-bold">Gentle reminders</h2>
                        <p className="mb-2 text-xs text-ink-soft">A preview only. Reminders do not send notifications yet.</p>
                        <div className="divide-y divide-line">
                            <Toggle label="Evening journal" checked={reminders.journal} onChange={() => setReminders((current) => ({ ...current, journal: !current.journal }))} />
                            <Toggle label="Water check-ins" checked={reminders.water} onChange={() => setReminders((current) => ({ ...current, water: !current.water }))} />
                            <Toggle label="Habit streaks" checked={reminders.habits} onChange={() => setReminders((current) => ({ ...current, habits: !current.habits }))} />
                            <Toggle label="Weekly reflection" checked={reminders.weekly} onChange={() => setReminders((current) => ({ ...current, weekly: !current.weekly }))} />
                        </div>
                    </Card>

                    <Alert type={message.type}>{message.text}</Alert>
                    <div className="flex flex-wrap gap-3">
                        <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save changes"}</Button>
                        <Button variant="soft" onClick={handleSignOut}>Sign out</Button>
                    </div>
                </form>

                <div className="space-y-6">
                    <Card className="space-y-4">
                        <h2 className="text-base font-bold">Profile picture</h2>
                        {/* Shown until the user uploads a picture (it is mandatory for users). */}
                        {!user.avatar_path && (
                            <Alert type="error">
                                Add a profile picture to continue. The rest of MindSpace opens as soon as it is uploaded.
                            </Alert>
                        )}
                        <AvatarUploader />
                    </Card>

                    <Card>
                        <h2 className="text-base font-bold">Your progress</h2>
                        <LoadingState loading={summary.loading} error={summary.error}>
                            {stats && (
                                <dl className="mt-3 grid grid-cols-2 gap-4 text-center">
                                    <div>
                                        <dd className="text-2xl font-bold">{stats.total_entries}</dd>
                                        <dt className="text-xs text-ink-soft">Entries</dt>
                                    </div>
                                    <div>
                                        <dd className="text-2xl font-bold">{stats.total_habits}</dd>
                                        <dt className="text-xs text-ink-soft">Habits</dt>
                                    </div>
                                    <div>
                                        <dd className="text-2xl font-bold">{stats.average_mood ?? "—"}</dd>
                                        <dt className="text-xs text-ink-soft">Avg mood</dt>
                                    </div>
                                    <div>
                                        <dd className="text-2xl font-bold">{stats.streak}</dd>
                                        <dt className="text-xs text-ink-soft">Day streak</dt>
                                    </div>
                                </dl>
                            )}
                        </LoadingState>
                    </Card>

                    <Card>
                        <h2 className="text-base font-bold text-danger">Delete account</h2>
                        <p className="mt-2 text-xs text-ink-soft">
                            This removes your account and every journal entry, habit, goal and water log. It cannot be undone.
                        </p>
                        <Button variant="danger" className="mt-4" onClick={() => setConfirmOpen(true)}>
                            Delete my account
                        </Button>
                    </Card>
                </div>
            </div>

            {confirmOpen && (
                <ConfirmDialog
                    title="Delete this account?"
                    message="All of your data will be removed and this cannot be undone."
                    confirmLabel="Delete account"
                    busy={deleting}
                    error={deleteError}
                    onConfirm={handleDelete}
                    onCancel={() => {
                        setConfirmOpen(false);
                        setPassword("");
                        setDeleteError("");
                    }}
                >
                    <div className="mt-4">
                        <PasswordInput
                            id="delete-password"
                            name="delete-password"
                            label="Your password"
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                        />
                    </div>
                </ConfirmDialog>
            )}
        </div>
    );
}
