import { db } from "./index.js";
import { events } from "./schema.js";

db.transaction((tx) => {
  tx.delete(events).run();
  tx.insert(events).values([
    { title: "Hackathon Kick-off", date: "2026-12-04", place: "Main Hall" },
    { title: "Football: CS vs EE", date: "2026-12-06", place: "Sports Field" },
    { title: "Career Talk: Working Remotely", date: "2026-12-10", place: "Room B12" }
  ]).run();
});
console.log("Seeded 3 events.");
