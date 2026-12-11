// Show console exercises on the page too.
const output = document.querySelector("#output");

function log(message) {
  console.log(message);
  output.textContent += message + "\n";
}

function logError(message) {
  console.error(message);
  output.textContent += message + "\n";
}

function onRun(id, action) {
  document.getElementById(id).addEventListener("click", async () => {
    const buttons = document.querySelectorAll("button");
    for (const button of buttons) button.disabled = true;
    output.textContent = "";
    try {
      await action();
    } catch (error) {
      logError(error.message);
    } finally {
      for (const button of buttons) button.disabled = false;
    }
  });
}
