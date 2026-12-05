const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const ROLES = ["user", "admin"];

export function validateRegister(body) {
  const { name, email, password, confirmPassword, role } = body ?? {};
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return "Name, email and password are required";
  }
  if (name.trim().length < 2) {
    return "Name must be at least 2 characters";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }
  if (confirmPassword !== undefined && confirmPassword !== password) {
    return "Passwords do not match";
  }
  if (role !== undefined && !ROLES.includes(role)) {
    return "Role must be user or admin";
  }
  return null;
}

export function validateLogin(body) {
  const { email, password, role } = body ?? {};
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return "Email and password are required";
  }
  if (role !== undefined && !ROLES.includes(role)) {
    return "Role must be user or admin";
  }
  return null;
}

export function validateHabit(body) {
  const { habit_name } = body ?? {};
  if (typeof habit_name !== "string") {
    return "Habit name is required";
  }
  const length = habit_name.trim().length;
  if (length < 2 || length > 100) {
    return "Habit name must be 2 to 100 characters";
  }
  return null;
}
