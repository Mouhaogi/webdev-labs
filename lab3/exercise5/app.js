function wait(seconds, fail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fail) reject(new Error("Step 2 failed."));
      else resolve();
    }, seconds * 1000);
  });
}

function runChain() {
  return wait(1)
    .then(() => {
      log("Step 1");
      return wait(1);
    })
    .then(() => {
      log("Step 2");
      return wait(1);
    })
    .then(() => log("Step 3"));
}

async function run(fail = false) {
  try {
    await wait(1);
    log("Step 1");
    await wait(1, fail);
    log("Step 2");
    await wait(1);
    log("Step 3");
  } catch (error) {
    logError(error.message);
  }
}

onRun("chain", runChain);
onRun("success", () => run());
onRun("failure", () => run(true));
