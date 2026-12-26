import { useState } from "react";
import Alert from "../ui/Alert.jsx";
import Button from "../ui/Button.jsx";
import AvatarPicker from "./AvatarPicker.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { removeAvatar, uploadAvatar } from "../../api/profile.js";

// Change-picture box used on the profile pages.
// // Only admins can remove pictures. Users must keep theirs.
export default function AvatarUploader({ canRemove = false }) {
    const { user, refreshUser } = useAuth();
    const [file, setFile] = useState(null);
    const [inputKey, setInputKey] = useState(0);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");
    const [busy, setBusy] = useState(false);

    async function handleUpload() {
        setBusy(true);
        setError("");
        setNotice("");
        try {
            // The backend expects multipart/form-data with the file in the "avatar" field.
            const form = new FormData();
            form.append("avatar", file);
            await uploadAvatar(form);
            // Reload the logged in user so the navbar shows the new picture straight away.
            await refreshUser();
            setFile(null);
            setInputKey((key) => key + 1); // clears the file input
            setNotice("Profile picture updated.");
        } catch (failure) {
            setError(failure.message);
        } finally {
            setBusy(false);
        }
    }

    async function handleRemove() {
        setBusy(true);
        setError("");
        setNotice("");
        try {
            await removeAvatar();
            await refreshUser();
            setNotice("Profile picture removed.");
        } catch (failure) {
            setError(failure.message);
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="space-y-4">
            <Alert type="success">{notice}</Alert>
            <AvatarPicker
                id="profile-avatar"
                file={file}
                person={user}
                inputKey={inputKey}
                onChange={setFile}
                onError={setError}
            />
            <Alert>{error}</Alert>
            <div className="flex flex-wrap gap-2">
                <Button onClick={handleUpload} disabled={!file || busy}>
                    {busy ? "Working..." : "Upload picture"}
                </Button>
                {canRemove && user.avatar_path && (
                    <Button variant="soft" onClick={handleRemove} disabled={busy}>
                        Remove picture
                    </Button>
                )}
            </div>
        </div>
    );
}
