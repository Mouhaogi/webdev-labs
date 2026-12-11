# Lab 7 — Campus Events

Campus Events saves events in SQLite. You can add an event, mark it as going, or delete it. The list and your choices are still there when you restart the server.

## Run the app

Use Node.js 24 LTS. Open two Git Bash windows in the lab7 folder.

In the first window, set up the database and start the server.

```bash
cd server
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

Run the seed command once for the sample events. Running it again replaces your events with the three samples. On later starts, just run `npm run dev` in each folder.

In the second window, start the client.

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173. Add an event, click **Going?**, and refresh the page. The button should still say **✓ Going**. Click it again to change your choice.
