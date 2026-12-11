const message = document.querySelector("#status");
const list = document.querySelector("#users");
const reload = document.querySelector("#reload");
const missing = document.querySelector("#missing");

async function loadUsers(url) {
  message.textContent = "Loading...";
  list.replaceChildren();
  reload.disabled = true;
  missing.disabled = true;
  try {
    const users = await fetchUsers(url);
    renderUsers(users, list);
    message.textContent = "Users loaded successfully";
  } catch (error) {
    message.textContent = "Could not load users.";
  } finally {
    reload.disabled = false;
    missing.disabled = false;
  }
}

reload.addEventListener("click", () => loadUsers(usersUrl));
missing.addEventListener("click", () => loadUsers(missingUrl));
loadUsers(usersUrl);
