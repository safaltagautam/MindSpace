import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import {
  validateRegister,
  validateLogin,
  validateProfile,
} from "../utils/validator.js";
import {
  signToken,
  COOKIE_NAME,
  cookieOptions,
  clearCookieOptions,
} from "../utils/token.js";
import {
  createUser,
  findByEmail,
  updateUser,
  deleteUser,
} from "../models/userModel.js";

export async function register(req, res) {
  const error = validateRegister(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const name = req.body.name.trim();
  const email = req.body.email.trim().toLowerCase();
  const role = req.body.role ?? "user";

  
  if (role === "admin") {
    const code = process.env.ADMIN_SIGNUP_CODE;
    if (!code || req.body.adminCode !== code) {
      throw new AppError("Invalid admin code", 403);
    }
  }

  const existing = await findByEmail(email);
  if (existing) {
    throw new AppError("Email already registered", 409);
  }
  const passwordHash = await bcrypt.hash(req.body.password, 10);
  const user = await createUser(name, email, passwordHash, role);
  res.status(201).json({ message: "Registered successfully", user });
}

export async function login(req, res) {
  const error = validateLogin(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const email = req.body.email.trim().toLowerCase();
  const user = await findByEmail(email);
  const passwordMatches = user
    ? await bcrypt.compare(req.body.password, user.password_hash)
    : false;

  const roleMatches = !req.body.role || (user && user.role === req.body.role);
  if (!user || !passwordMatches || !roleMatches) {
    throw new AppError("Invalid email or password", 401);
  }
  if (user.status !== "active") {
    throw new AppError("This account is not active", 403);
  }
  const token = signToken(user.id);
  res.cookie(COOKIE_NAME, token, cookieOptions);
  res.json({
    message: "Logged in successfully",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
}

export function logout(req, res) {
  res.clearCookie(COOKIE_NAME, clearCookieOptions);
  res.json({ message: "Logged out successfully" });
}

export function me(req, res) {
  res.json({ user: req.user });
}


export async function updateMe(req, res) {
  const error = validateProfile(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const data = { ...req.body };
  if (typeof data.name === "string") {
    data.name = data.name.trim();
  }
  const user = await updateUser(req.user.id, data);
  res.json({ message: "Profile updated", user });
}


export async function deleteMe(req, res) {
  const password = req.body?.password;
  if (typeof password !== "string" || !password) {
    throw new AppError("Password is required to delete your account", 400);
  }
  const account = await findByEmail(req.user.email);
  const passwordMatches = await bcrypt.compare(password, account.password_hash);
  if (!passwordMatches) {
    throw new AppError("Incorrect password", 401);
  }
  await deleteUser(req.user.id);
  res.clearCookie(COOKIE_NAME, clearCookieOptions);
  res.json({ message: "Account and all its data deleted" });
}
