import { randomBytes } from "node:crypto";
import { writeFileSync } from "node:fs";

try {
  writeFileSync(".env", "SESSION_SECRET=" + randomBytes(32).toString("hex") + "\n", { flag: "wx", mode: 0o600 });
  console.log("Created the local .env file.");
} catch (err) {
  if (err.code !== "EEXIST") throw err;
  console.log("The local .env file already exists.");
}
