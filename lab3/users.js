const usersUrl = "https://jsonplaceholder.typicode.com/users";
const missingUrl = "https://jsonplaceholder.typicode.com/does-not-exist";

async function fetchUsers(url = usersUrl) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("HTTP " + response.status);
  return await response.json();
}

function renderUsers(users, list) {
  list.replaceChildren();
  for (const user of users) {
    const item = document.createElement("li");
    const name = document.createElement("strong");
    const email = document.createElement("small");
    name.textContent = user.name;
    email.textContent = user.email;
    item.append(name, email);
    list.append(item);
  }
}
