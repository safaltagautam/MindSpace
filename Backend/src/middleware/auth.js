import { AppError } from "../utils/AppError.js";
import { COOKIE_NAME, verifyToken } from "../utils/token.js";
import { findById } from "../models/userModel.js";


export async function requireAuth(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) {
    throw new AppError("Please log in first", 401);
  }

  let payload;
  try {
    payload = verifyToken(token);
  } catch {
    throw new AppError("Session expired, please log in again", 401);
  }

  const user = await findById(payload.id);
  if (!user) {
    throw new AppError("Account no longer exists", 401);
  }
  if (user.status !== "active") {
    throw new AppError("This account is not active", 403);
  }

  req.user = user;
  next();
}


export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      throw new AppError("You do not have access to this page", 403);
    }
    next();
  };
}
