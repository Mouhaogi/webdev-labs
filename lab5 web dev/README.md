# Lab 5 — Full Stack: Campus Events

This app lists campus events. You can add an event with a title, date, and place. You can also delete it. React shows the list, and the Express server keeps the data in memory.

## Run the app

Open two Git Bash terminals in the lab5 folder. Use Node.js 22.12 or later.

**Terminal 1 — server**

```bash
cd server
npm install
npm run dev
```

**Terminal 2 — client**

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173 in your browser. Keep both terminals open. Vite forwards requests that start with /api to Express on port 3000.

## Check the features

- Open the page. You should see the three starting events.
- Click Add with the form empty. You should see a message under each field.
- Add an event and refresh the page. The event stays in the list.
- Delete the event and refresh. It stays deleted.
- Restart Express. The original three events come back because the list is stored in memory.

| Request | Result |
| --- | --- |
| GET /api/events | 200 and the list |
| POST /api/events | 201 and the new event, or 422 and field errors |
| DELETE /api/events/:id | 204 with an empty body, or 404 if the event is missing |
