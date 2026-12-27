import fs from "node:fs/promises";
import path from "node:path";
import { UPLOAD_ROOT } from "../config/paths.js";

// Turns a stored relative path (e.g. "avatars/abc.jpg") into a full disk path.
export function uploadPath(relativePath) {
  return path.join(UPLOAD_ROOT, relativePath);
}

// Deletes an uploaded file when it is replaced, removed, or no longer needed.
// Checks that the file is inside uploads/ to prevent deleting other files.
// Ignores missing files because they are already deleted.
export async function removeUpload(relativePath) {
  if (!relativePath) return;
  const fullPath = uploadPath(relativePath);
  if (!fullPath.startsWith(UPLOAD_ROOT + path.sep)) return;
  await fs.unlink(fullPath).catch(() => {});
}
