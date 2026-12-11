import bcrypt from "bcryptjs";

const admin = {
  id: "u1", email: "admin@events.dev", role: "admin",
  passwordHash: await bcrypt.hash("admin-pass-123", 12)
};
export const users = [admin];
let nextUserId = 2;

export function publicUser({ id, email, role }) {
  return { id, email, role };
}

export function sendError(res, status, code, message, details) {
  const error = { code, message };
  if (details) error.details = details;
  return res.status(status).json({ error });
}

function cleanEmail(value) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

function validPassword(value) {
  return typeof value === "string" && value.length >= 8 && Buffer.byteLength(value, "utf8") <= 72;
}

export async function register(req, res) {
  const email = cleanEmail(req.body?.email);
  const password = req.body?.password;
  if (!/^[^\s@]+@[^\s@]+$/.test(email) || !validPassword(password)) {
    return sendError(res, 422, "VALIDATION_ERROR", "Enter a valid email and a password of at least 8 characters (72 bytes maximum).");
  }

  const passwordHash = await bcrypt.hash(password, 12);
  // Check after the wait so two requests cannot register the same email.
  if (users.some((u) => u.email === email)) {
    return sendError(res, 409, "EMAIL_TAKEN", "This email is already registered.");
  }
  const user = { id: "u" + nextUserId++, email, passwordHash, role: "student" };
  users.push(user);
  res.status(201).json(publicUser(user));
}

export async function checkCredentials(req, res, next) {
  const email = cleanEmail(req.body?.email);
  const password = req.body?.password;
  const user = users.find((u) => u.email === email);
  // Do the same comparison for unknown accounts. Only a known user can log in.
  const matches = validPassword(password) &&
    await bcrypt.compare(password, user?.passwordHash ?? admin.passwordHash);
  if (!user || !matches) {
    return sendError(res, 401, "INVALID_CREDENTIALS", "Invalid email or password.");
  }
  req.user = user;
  next();
}

export function requireRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) return sendError(res, 403, "FORBIDDEN", "You are not allowed to do this.");
    next();
  };
}
