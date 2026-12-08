async function loadUsers(url = usersUrl) {
  try {
    const response = await fetch(url);
    console.log(response);
    console.log(response.status);
    console.log(response.ok);
    log("HTTP status: " + response.status);
    log("OK: " + response.ok);
    if (!response.ok) throw new Error("Request failed.");

    const users = await response.json();
    console.log(users);
    log("Users received: " + users.length);
    for (const user of users) log(user.name);
  } catch (error) {
    logError(error.message);
  }
}

onRun("load", () => loadUsers());
onRun("missing", () => loadUsers(missingUrl));
