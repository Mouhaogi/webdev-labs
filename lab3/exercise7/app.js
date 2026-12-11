const message = document.querySelector("#status");
const list = document.querySelector("#users");
const button = document.querySelector("#reload");

async function loadUsers() {
  button.disabled = true;
  list.replaceChildren();
  message.textContent = "Loading...";
  try {
    const users = await fetchUsers();
    renderUsers(users, list);
    message.textContent = users.length + " users loaded.";
  } catch (error) {
    message.textContent = "Could not load users.";
  } finally {
    button.disabled = false;
  }
}

button.addEventListener("click", loadUsers);
loadUsers();
