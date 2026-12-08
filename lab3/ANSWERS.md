# Lab 3 — Predictions and answers

## 1. Timers

**A.** I expect A, C, B. A and C run now. The timer runs after this code ends. With 1000 ms, the order stays the same. B appears about one second later.

**B.** I expect 1, 4, 3, 2. The program prints 4 before it runs the zero-delay timer. The timer for 2 waits about one second.

**C.** My timeline is below. Both timers start counting during the first part of the program.

| Time | Message | Why |
| --- | --- | --- |
| At the start | Start | It is the first line. |
| Just after Start | End | The program keeps going after it sets the timers. |
| About 1 second later | Timer 2 | It has the shorter wait. |
| About 2 seconds later | Timer 1 | It has the longer wait. |

**Test result.** A, B, and C all printed the messages in the predicted order.

## 2. Callbacks

**A.** After about two seconds, the program prints “Hello!” and then “Finished”.

**B.** The callback for Step 1 starts Step 2. The callback for Step 2 starts Step 3. Each step waits one second. After Step 3, the program prints “Done!” right away.

**C.** Each new step sits inside the callback for the last step. With ten steps, the code would go far to the right. It would be hard to read and hard to change one step.

## 3. Promises

**A and B.** The first promise finishes with no value. The second gives a message to the next function.

**C.** I return `wait(1)` so the next `.then()` waits for it. If I leave out `return`, the timer still starts, but the chain moves on too soon.

## 4. Success and failure

1. The success function in `.then()` runs when the promise succeeds.
2. `.catch()` runs when the promise fails.
3. `.finally()` runs after either result. Both cases end with “Request finished.”

## 5. Async and await

Both versions print Step 1, Step 2, and Step 3 in order. In the failure test, Step 1 runs. Then Step 2 fails, and the program jumps to `catch`. Step 3 does not run.

I find `async/await` easier to read. I can follow the steps from top to bottom.

## 6. Fetch

`response.status` is the HTTP status code. `response.ok` is true for a status from 200 to 299. The users URL gives 200 and true. The missing page gives 404 and false.

The first `await` gives me the response. The second one, `await response.json()`, reads the body and turns the JSON into JavaScript data. Here the result is a list of users.

## 7. User list

The page gets the users, checks the response, and reads the JSON. The render function adds each user's name and email to the list.

## 8. Loading and errors

The first message is “Loading...”. A good request shows the list. The missing page shows “Could not load users.” I check `response.ok` because a 404 can still give me a response. The buttons work again after either result.

## 9. One at a time or together

1. One at a time, the requests take about 4.5 seconds: 2 + 1 + 1.5.
2. Together, they take about 2 seconds.
3. The three waits overlap. The total time is close to the longest wait.
4. If news needs the courses first, I wait for the courses before asking for news. Events can still load at the same time as courses.

**Test result.** The browser showed 4.50 seconds for the first run and 2.00 seconds for the parallel run.

## 10. User search

The search checks part of the name. Uppercase and lowercase letters work the same way. A match shows the name and email. If no name matches, the page says “No users found.” An empty search shows all users.

## 11. Search order

Either search can finish first because each wait is random. An old result could replace a new one. I give each search a number. Only the search with the latest number can change the message.

## 12. Course dashboard

The two lists do not need each other, so I load them together with `Promise.all()`. The button is disabled while they load. If a request fails, I show an error. The `finally` block turns the button back on.

## Final challenge — Option B

The course browser loads a JSON file. I can search by course title or code and choose a level. If the file cannot load, the page shows an error and a button to try again.

## Reflection

1. `fetch("/api/users")` gives me a promise. With `await fetch("/api/users")`, I wait for the response and can check its status.
2. A promise stands for a result that will be ready later. The operation can succeed or fail.
3. The states are **pending** (waiting), **fulfilled** (success), and **rejected** (failure).
4. A and C print first because they run right away. The timer prints B after the current code ends.
5. With `.then()`, I pass a function to run when the promise succeeds. With `await`, the rest of my async function waits for the result.
6. `await response.json()` reads the body and gives me the data in a form that JavaScript can use.
7. I check `response.ok` so I can show an error when the server sends a status like 404.
8. I use `Promise.all()` when I need several results and the requests can start together.
9. A later request can finish first. If the earlier request finishes last and updates the page, the user can see an old result.
