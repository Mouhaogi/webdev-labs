# Lab 6 — Authentication: Campus Events With Accounts

Anyone can read the events. Students can register, log in, add events, and delete the events they own. Admins can delete any event and see the accounts table. The three starting events belong to the demo admin.

## Run on Windows

Use Node.js 22.12 or newer. Open two Git Bash terminals in the lab6 folder.

**Terminal 1**

```bash
cd server
npm install
npm run setup
npm run dev
```

**Terminal 2**

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173. The setup command makes a local .env file with a random secret. It preserves the existing file if you run it again. For the separate JWT challenge, stop both servers with Ctrl+C before starting the other version on the same ports.

## Try it

1. Open the page as a guest. Read the events.
2. Choose **No account? Register**. Create a student account and add an event. Refresh the page. You are still logged in.
3. Delete your event. Log out. The login form returns.
4. Use the course's local demo admin, **admin@events.dev** with **admin-pass-123**, to see the accounts table and event counts. The request files contain classroom examples only.
5. Restart Express. Student accounts, events you added, and sessions reset. The starting events and the admin are recreated.

The 11 short answers are in `ANSWERS.md`. From `server`, run `node playground/hash.js` for the bcrypt exercise. The `requests` folder contains the eight JSON examples from the worksheet.
