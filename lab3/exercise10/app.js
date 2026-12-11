const form = document.querySelector("#search-form");
const input = document.querySelector("#search");
const message = document.querySelector("#status");
const results = document.querySelector("#results");
let latestSearch = 0;

function showMessage(text) {
  message.textContent = text;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const currentSearch = ++latestSearch;
  const query = input.value.trim().toLowerCase();
  results.replaceChildren();
  showMessage("Searching...");
  try {
    const users = await fetchUsers();
    if (currentSearch !== latestSearch) return;
    const matches = users.filter((user) => user.name.toLowerCase().includes(query));
    renderUsers(matches, results);
    showMessage(matches.length ? "Matches: " + matches.length : "No users found.");
  } catch (error) {
    if (currentSearch === latestSearch) showMessage("Could not load users.");
  }
});
