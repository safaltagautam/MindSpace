import { AppError } from "../utils/AppError.js";
import { setAvatar } from "../models/userModel.js";
import { removeUpload } from "../utils/files.js";

// PUT /api/profile/avatar  (any logged in user, form-data field "avatar")
// Replaces the profile picture. Used by users to change it and by admins to
// add the optional one.
export async function updateAvatar(req, res) {
  if (!req.file) {
    throw new AppError("Choose an image to upload", 400);
  }
  const newPath = `avatars/${req.file.filename}`;
  const oldPath = req.user.avatar_path;
  try {
    const user = await setAvatar(req.user.id, newPath);
    // Delete the old picture only after the database update succeeded.
    await removeUpload(oldPath);
    res.json({ message: "Profile picture updated", user });
  } catch (error) {
    // The database update failed, so throw away the new file instead.
    await removeUpload(newPath);
    throw error;
  }
}

// DELETE /api/profile/avatar
// The picture is mandatory for users, so only admins (where it is optional)
// may remove it. A user replaces it with PUT instead.
export async function deleteAvatar(req, res) {
  if (req.user.role === "user") {
    throw new AppError(
      "A profile picture is required. Upload a new one to replace it",
      400,
    );
  }
  const oldPath = req.user.avatar_path;
  const user = await setAvatar(req.user.id, null);
  await removeUpload(oldPath);
  res.json({ message: "Profile picture removed", user });
}
