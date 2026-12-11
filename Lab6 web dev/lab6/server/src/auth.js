import session from "express-session";
import { users, publicUser, sendError, checkCredentials } from "./accounts.js";

export function configureAuth(app) {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("Run npm run setup to create SESSION_SECRET.");
  const cookie = { httpOnly: true, sameSite: "lax", secure: false, path: "/" };
  app.use(session({
    secret, resave: false, saveUninitialized: false,
    cookie: { ...cookie, maxAge: 60 * 60 * 1000 }
  }));

  app.post("/api/auth/login", checkCredentials, (req, res, next) => {
    req.session.regenerate((error) => {
      if (error) return next(error);
      req.session.userId = req.user.id;
      req.session.save((err) => {
        if (err) return next(err);
        res.json(publicUser(req.user));
      });
    });
  });

  app.post("/api/auth/logout", (req, res, next) => {
    req.session.destroy((err) => {
      if (err) return next(err);
      res.clearCookie("connect.sid", cookie);
      res.status(204).end();
    });
  });
}

export function requireAuth(req, res, next) {
  const user = users.find((u) => u.id === req.session.userId);
  if (!user) return sendError(res, 401, "UNAUTHENTICATED", "Please log in.");
  req.user = user;
  next();
}
