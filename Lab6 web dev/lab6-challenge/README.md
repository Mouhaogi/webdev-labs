# Lab 6 challenge — Access and refresh tokens

## Design and tests

1. Login returns a signed access token with the user ID and role. It lasts 15 minutes.
2. React holds the access token in memory and sends it in the Authorization header.
3. A separate random refresh token lives in an HttpOnly cookie for seven days. Its path is /api/auth.
4. The server stores a digest of each refresh token. When it rotates one, it deletes the old entry.
5. On page load, React asks for a refresh and then loads the current user. If a protected request gets 401, it refreshes once and retries once.
6. For the expiry test, the access token lasted 20 seconds. After 30 seconds, adding an event still worked. The requests were 401, then a successful refresh, then 201.
7. Logging out cleared the cookie and ended the server login. After a reload, the login form came back.

## Run locally

Use Node.js 22.12 or newer. Stop the session version first. From this lab6-challenge folder, start the server in one terminal and the client in another.

**Server**

```bash
cd server
npm install
npm run setup
npm run dev
```

**Client**

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173. Register a student or use the local classroom admin account (`admin@events.dev`, `admin-pass-123`). To repeat the short expiry test, add `ACCESS_TOKEN_TTL=20s` to the server's local .env file, restart the server, then register and log in. To return to 15 minutes, remove that line and restart.
