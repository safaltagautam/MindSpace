import PageHeader from "../components/app/PageHeader.jsx";
import Card from "../components/ui/Card.jsx";
import Input from "../components/ui/Input.jsx";
import AvatarUploader from "../components/profile/AvatarUploader.jsx";
import { useAuth } from "../hooks/useAuth.js";

// Small admin profile page. The picture is optional for admins,
// so (unlike users) they are allowed to remove it again.
export default function AdminProfile() {
    const { user } = useAuth();

    return (
        <div>
            <PageHeader title="Admin Profile" subtitle="Your picture is optional for admin accounts." />
            <div className="grid gap-6 lg:grid-cols-2">
                <Card className="space-y-4">
                    <h2 className="text-base font-bold">Profile picture</h2>
                    <AvatarUploader canRemove />
                </Card>
                <Card className="space-y-4">
                    <h2 className="text-base font-bold">Account</h2>
                    <Input id="admin-name" label="Name" value={user.name} readOnly disabled />
                    <Input id="admin-email" label="Email" value={user.email} readOnly disabled />
                </Card>
            </div>
        </div>
    );
}
