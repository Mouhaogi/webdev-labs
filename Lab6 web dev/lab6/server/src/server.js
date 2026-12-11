import express from "express";

import cors from "cors";
import { users, publicUser, register, requireRole, sendError } from "./accounts.js";
import { configureAuth, requireAuth } from "./auth.js";

const app = express();
const PORT = 3000;
const events = [
  { id: "e1", title: "Hackathon Kick-off", date: "2026-12-04", place: "Main Hall", ownerId: "u1" },
  { id: "e2", title: "Football: CS vs EE", date: "2026-12-06", place: "Sports Field", ownerId: "u1" },
  { id: "e3", title: "Career Talk: Working Remotely", date: "2026-12-10", place: "Room B12", ownerId: "u1" }
];
let nextId = 4;

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use("/api", (req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});
configureAuth(app);
app.post("/api/auth/register", register);
app.get("/api/auth/me", requireAuth, (req, res) => res.json(publicUser(req.user)));

function validateEvent(body) {
  const errors = {};
  if (typeof body.title !== "string" || !body.title.trim()) {
    errors.title = "A title is required.";
  }
  if (typeof body.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(body.date)) {
    errors.date = "The date must look like 2026-12-31.";
  }
  if (typeof body.place !== "string" || !body.place.trim()) {
    errors.place = "A place is required.";
  }
  return errors;
}

app.get("/api/events", (req, res) => {
  res.json(events);
});

app.post("/api/events", requireAuth, (req, res) => {
  const body = req.body ?? {};
  const errors = validateEvent(body);
  if (Object.keys(errors).length) {
    return sendError(res, 422, "VALIDATION_ERROR", "Please correct the event.", errors);
  }

  const event = { id: "e" + nextId++, title: body.title.trim(), date: body.date, place: body.place.trim(), ownerId: req.user.id };
  events.push(event);
  res.status(201).json(event);
});

app.delete("/api/events/:id", requireAuth, (req, res) => {
  const index = events.findIndex((item) => item.id === req.params.id);
  if (index === -1) {
    return sendError(res, 404, "NOT_FOUND", 'No event with id "' + req.params.id + '".');
  }
  if (events[index].ownerId !== req.user.id && req.user.role !== "admin") {
    return sendError(res, 403, "FORBIDDEN", "You are not allowed to do this.");
  }
  events.splice(index, 1);
  res.status(204).end();
});

app.get("/api/admin/users", requireAuth, requireRole("admin"), (req, res) => {
  res.json(users.map((user) => ({
    ...publicUser(user), eventCount: events.filter((e) => e.ownerId === user.id).length
  })));
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return sendError(res, 400, "INVALID_JSON", "The request body must be valid JSON.");
  }
  next(err);
});

app.listen(PORT, "127.0.0.1", () => console.log("Events API on http://localhost:" + PORT));
