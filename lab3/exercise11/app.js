const output = document.querySelector("#output");
const input = document.querySelector("#query");
const message = document.querySelector("#status");
const raceButton = document.querySelector("#race");
let latestSearch = 0;

function search(query) {
  const delay = Math.random() * 3000;
  return new Promise((resolve) => {
    setTimeout(() => resolve('Results for "' + query + '"'), delay);
  });
}

function printResult(result) {
  console.log(result);
  output.textContent += result + "\n";
}

raceButton.addEventListener("click", async () => {
  output.textContent = "";
  raceButton.disabled = true;
  try {
    await Promise.all([
      search("web").then(printResult),
      search("web development").then(printResult)
    ]);
  } finally {
    raceButton.disabled = false;
  }
});

input.addEventListener("input", async () => {
  const request = ++latestSearch;
  const query = input.value.trim();
  if (!query) {
    message.textContent = "";
    return;
  }
  message.textContent = "Searching...";
  const result = await search(query);
  if (request === latestSearch) message.textContent = result;
});
