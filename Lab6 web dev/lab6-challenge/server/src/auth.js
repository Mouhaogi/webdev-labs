import { randomBytes, createHash } from "node:crypto";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import { users, checkCredentials, sendError } from "./accounts.js";

const secret = process.env.JWT_SECRET;
if (!secret || secret.length < 32) throw new Error("Run npm run setup to create JWT_SECRET.");
const lifetime = 7 * 24 * 60 * 60 * 1000;
const cookie = { httpOnly: true, sameSite: "lax", secure: false, path: "/api/auth" };
const sessions = new Map(); // session ID -> current refresh record
const refreshIndex = new Map(); // refresh digest -> session ID

function digest(value) {
  return createHash("sha256").update(value).digest("hex");
}

function revoke(record) {
  if (!record) return;
  refreshIndex.delete(record.hash);
  sessions.delete(record.sid);
}

function readRefresh(req) {
  const value = req.cookies.refreshToken;
  if (typeof value !== "string" || value.length !== 64) return null;
  const record = sessions.get(refreshIndex.get(digest(value)));
  if (record && record.expires <= Date.now()) {
    revoke(record);
    return null;
  }
  return record;
}

function issue(res, user, sid) {
  const refresh = randomBytes(32).toString("hex");
  const hash = digest(refresh);
  const token = jwt.sign({ role: user.role, sid }, secret, {
    subject: user.id, jwtid: randomBytes(12).toString("hex"), algorithm: "HS256", expiresIn: process.env.ACCESS_TOKEN_TTL || "15m"
  });
  sessions.set(sid, { sid, hash, userId: user.id, expires: Date.now() + lifetime });
  refreshIndex.set(hash, sid);
  res.cookie("refreshToken", refresh, { ...cookie, maxAge: lifetime });
  res.json({ token });
}

export function configureAuth(app) {
  app.use(cookieParser());
  app.post("/api/auth/login", checkCredentials, (req, res) => {
    revoke(readRefresh(req));
    for (const record of sessions.values()) {
      if (record.expires <= Date.now()) revoke(record);
    }
    issue(res, req.user, randomBytes(16).toString("hex"));
  });

  app.post("/api/auth/refresh", (req, res) => {
    const record = readRefresh(req);
    if (!record) return sendError(res, 401, "UNAUTHENTICATED", "Please log in.");
    const user = users.find((u) => u.id === record.userId);
    revoke(record);
    if (!user) return sendError(res, 401, "UNAUTHENTICATED", "Please log in.");
    issue(res, user, record.sid);
  });

  app.post("/api/auth/logout", (req, res) => {
    revoke(readRefresh(req));
    res.clearCookie("refreshToken", cookie);
    res.status(204).end();
  });
}

export function requireAuth(req, res, next) {
  const [scheme, token] = (req.get("Authorization") || "").split(" ");
  if (scheme === "Bearer" && token) {
    try {
      const claims = jwt.verify(token, secret, { algorithms: ["HS256"] });
      const record = sessions.get(claims.sid);
      if (record && record.userId === claims.sub && record.expires > Date.now()) {
        req.user = users.find((u) => u.id === claims.sub);
      }
    } catch {
      // A missing, expired, or invalid login has the same public response.
    }
  }
  if (!req.user) return sendError(res, 401, "UNAUTHENTICATED", "Please log in.");
  next();
}
