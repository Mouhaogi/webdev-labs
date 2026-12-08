# Lab 6 — Answers

1. **Salt.** The bcrypt hash includes the salt and the cost. Each call uses a fresh salt, so the two hashes are different. The first comparison prints true. Changing the capital letter makes the second print false.

2. **Waiting for the password check.** The comparison returns a Promise. A Promise is an object, so JavaScript treats it as true even while it is waiting. Only the Boolean result answers the password question. The login route uses `await`; a wrong password gets 401.

3. **Login message.** Both mistakes get 401 and “Invalid email or password.” A different message would tell someone which emails have accounts.

4. **Cookie.** Express sends a signed session ID named `connect.sid` with `Path=/`, `Expires`, `HttpOnly`, and `SameSite=Lax`. HttpOnly keeps page scripts from reading the cookie, which helps protect it from theft through injected scripts. SameSite=Lax keeps it off most cross-site form submissions, which reduces the risk of unwanted requests. This lab runs on local HTTP.

5. **Restart.** After a restart, /me returns 401 even if the browser still has its cookie. The server lost its in-memory sessions and users. A real app could keep sessions in Redis, users in a database, and the signing secret stable across restarts.

6. **Owner.** The server sets `ownerId: req.user.id`. That ID comes from the authenticated account. A value typed by the client cannot choose a different owner.

7. **Order.** First run requireAuth. It checks the login and sets req.user. Then run requireRole("admin"). It reads the role from that user. In the opposite order, req.user is still missing.

8. **Deleting an event.** A student can delete their own events. Another student with the same role cannot delete those events. The route needs both the event's owner and the user's role.

9. **CORS and cookies.** Cookies can identify a logged-in person. For a credentialed cross-origin response, the browser requires the server to name the allowed origin. A wildcard does not give that permission.

10. **Proxy.** The page and the /api request use the same origin on port 5173. The browser sends its cookie normally. Vite forwards the request to Express and passes the answer back. When calling port 3000 directly, the different port makes it a different origin.

11. **Server permissions.** The student gets 403 for deleting the admin's event and 403 for the list of accounts. Hiding the button and table keeps the page clear. The server still has to check permission on every protected request.

References for questions 4, 5, 9 and 10: [MDN — cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie), [Express — sessions](https://expressjs.com/en/resources/middleware/session.html), [MDN — CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS).
