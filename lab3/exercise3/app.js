// Part A: finish the wait without returning a message.
function waitOnly(seconds) {
  return new Promise((resolve) => setTimeout(resolve, seconds * 1000));
}

// Part B: give the next step a message.
function wait(seconds) {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (seconds === 1) resolve("One second has passed!");
      else if (seconds === 2) resolve("Two seconds have passed!");
      else resolve(seconds + " seconds have passed!");
    }, seconds * 1000);
  });
}

function chain() {
  log("Start");
  return wait(1)
    .then(() => {
      log("1 second");
      return wait(1);
    })
    .then(() => {
      log("2 seconds");
      return wait(1);
    })
    .then(() => {
      log("3 seconds");
      log("Finished");
    });
}

onRun("plain", () => waitOnly(2).then(() => log("Two seconds have passed!")));
onRun("value", () => wait(2).then((message) => log(message)));
onRun("chain", chain);
