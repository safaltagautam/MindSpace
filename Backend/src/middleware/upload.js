import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import multer from "multer";
import { AppError } from "../utils/AppError.js";
import { UPLOAD_ROOT } from "../config/paths.js";

// Allowed file types and their extensions are listed here.
// The file extension is taken from this list, not the uploaded file name.
const IMAGE_TYPES = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  
};

// Creates middleware to upload one file.
// - folder: folder where the file will be saved
// - types: allowed file types and their extensions
// - maxSize: maximum file size in bytes
// - field: name of the form field containing the file
function createUploader({ folder, types, maxSize, field }) {
  const directory = path.join(UPLOAD_ROOT, folder);
  // Create the folder on startup so the first upload never fails.
  fs.mkdirSync(directory, { recursive: true });

  const upload = multer({
    storage: multer.diskStorage({
      destination: directory,
      // Random file name: avoids clashes and hides the original name.
      filename: (req, file, cb) => {
        cb(null, crypto.randomUUID() + types[file.mimetype]);
      },
    }),
    limits: { fileSize: maxSize, files: 1 },
    fileFilter: (req, file, cb) => {
      if (!types[file.mimetype]) {
        return cb(new AppError("Only JPG or PNG  are allowed", 400));
      }
      cb(null, true);
    },
  });
  return upload.single(field);
}

// Profile picture: form-data field "avatar", max 2 MB.
export const uploadAvatar = createUploader({
  folder: "avatars",
  types: IMAGE_TYPES,
  maxSize: 2 * 1024 * 1024,
  field: "avatar",
});

// Image attached to a journal entry: form-data field "image", max 2 MB.
export const uploadJournalImage = createUploader({
  folder: "journal",
  types: IMAGE_TYPES,
  maxSize: 2 * 1024 * 1024,
  field: "image",
});
